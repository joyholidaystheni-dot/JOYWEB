import { openSync, readSync, writeSync, closeSync, copyFileSync, unlinkSync, statSync } from 'node:fs';

const CONTAINER_BOXES = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'edts', 'udta']);

function readTopLevelBoxes(fd, fileSize) {
  const boxes = [];
  let pos = 0;
  const hdr = Buffer.alloc(16);
  while (pos < fileSize) {
    const n = readSync(fd, hdr, 0, Math.min(16, fileSize - pos), pos);
    if (n < 8) break;
    let size = hdr.readUInt32BE(0);
    const type = hdr.toString('ascii', 4, 8);
    let headerSize = 8;
    if (size === 1) {
      if (n < 16) throw new Error(`Truncated 64-bit box header at ${pos}`);
      const big = hdr.readBigUInt64BE(8);
      if (big > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('File too large');
      size = Number(big);
      headerSize = 16;
    } else if (size === 0) {
      size = fileSize - pos;
    }
    if (size < headerSize || pos + size > fileSize) {
      throw new Error(`Invalid box "${type}" size ${size} at ${pos}`);
    }
    boxes.push({ type, start: pos, size, headerSize });
    pos += size;
  }
  return boxes;
}

function shiftChunkOffsets(moovBuf, start, end, delta) {
  let pos = start;
  while (pos + 8 <= end) {
    let size = moovBuf.readUInt32BE(pos);
    const type = moovBuf.toString('ascii', pos + 4, pos + 8);
    let hdr = 8;
    if (size === 1 && pos + 16 <= end) {
      size = Number(moovBuf.readBigUInt64BE(pos + 8));
      hdr = 16;
    }
    if (size < hdr || pos + size > end) break;

    if (CONTAINER_BOXES.has(type)) {
      shiftChunkOffsets(moovBuf, pos + hdr, pos + size, delta);
    } else if (type === 'stco') {
      const count = moovBuf.readUInt32BE(pos + hdr + 4);
      const tableStart = pos + hdr + 8;
      for (let i = 0; i < count; i++) {
        const offPos = tableStart + i * 4;
        const val = moovBuf.readUInt32BE(offPos);
        moovBuf.writeUInt32BE(val + delta, offPos);
      }
    } else if (type === 'co64') {
      const count = moovBuf.readUInt32BE(pos + hdr + 4);
      const tableStart = pos + hdr + 8;
      for (let i = 0; i < count; i++) {
        const offPos = tableStart + i * 8;
        const val = moovBuf.readBigUInt64BE(offPos);
        moovBuf.writeBigUInt64BE(val + BigInt(delta), offPos);
      }
    }
    pos += size;
  }
}

function faststartFile(filePath) {
  const fileSize = statSync(filePath).size;
  const fd = openSync(filePath, 'r');
  try {
    const boxes = readTopLevelBoxes(fd, fileSize);
    const moovIdx = boxes.findIndex((b) => b.type === 'moov');
    const mdatIdx = boxes.findIndex((b) => b.type === 'mdat');
    if (moovIdx === -1 || mdatIdx === -1) {
      console.log(`SKIP (missing moov/mdat): ${filePath}`);
      return false;
    }
    if (moovIdx < mdatIdx) {
      console.log(`OK (already faststart): ${filePath}`);
      return false;
    }

    const moovBox = boxes[moovIdx];
    const moovBuf = Buffer.allocUnsafe(moovBox.size);
    readSync(fd, moovBuf, 0, moovBox.size, moovBox.start);

    // Every box between insertion point (mdatIdx) and moovBox shifts forward by moovBox.size
    shiftChunkOffsets(moovBuf, moovBox.headerSize, moovBox.size, moovBox.size);

    const tmpPath = `${filePath}.faststart.tmp`;
    const outFd = openSync(tmpPath, 'w');
    const chunkBuf = Buffer.allocUnsafe(1024 * 1024);

    const copyRange = (start, length) => {
      let remaining = length;
      let offset = start;
      while (remaining > 0) {
        const toRead = Math.min(chunkBuf.length, remaining);
        const readBytes = readSync(fd, chunkBuf, 0, toRead, offset);
        if (readBytes <= 0) throw new Error(`Unexpected EOF reading ${filePath}`);
        writeSync(outFd, chunkBuf, 0, readBytes);
        offset += readBytes;
        remaining -= readBytes;
      }
    };

    try {
      for (let i = 0; i < mdatIdx; i++) {
        copyRange(boxes[i].start, boxes[i].size);
      }
      writeSync(outFd, moovBuf, 0, moovBuf.length);
      for (let i = mdatIdx; i < boxes.length; i++) {
        if (i === moovIdx) continue;
        copyRange(boxes[i].start, boxes[i].size);
      }
    } finally {
      closeSync(outFd);
    }

    closeSync(fd);
    copyFileSync(tmpPath, filePath);
    try { unlinkSync(tmpPath); } catch {}
    console.log(`FASTSTARTED: ${filePath} (moved moov ${moovBox.size} bytes before mdat)`);
    return true;
  } catch (err) {
    try { closeSync(fd); } catch {}
    throw err;
  }
}

for (const arg of process.argv.slice(2)) {
  faststartFile(arg);
}
