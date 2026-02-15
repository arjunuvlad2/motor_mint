const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const { BadRequestError } = require('../utils/errors');

class UploadService {
  constructor() {
    this.uploadDir = path.join(process.cwd(), 'uploads');
    this.allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    this.maxFileSize = 5 * 1024 * 1024; // 5MB
  }

  async ensureUploadDir() {
    try {
      await fs.mkdir(this.uploadDir, { recursive: true });
    } catch (error) {
      // Directory might already exist
    }
  }

  async uploadImage(file) {
    await this.ensureUploadDir();

    // Validate file type
    if (!this.allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestError('Invalid file type. Only images are allowed.');
    }

    // Validate file size
    const buffer = await file.toBuffer();
    if (buffer.length > this.maxFileSize) {
      throw new BadRequestError('File size exceeds maximum limit of 5MB.');
    }

    // Generate unique filename
    const ext = path.extname(file.filename || 'image.jpg');
    const uniqueId = crypto.randomBytes(16).toString('hex');
    const filename = `${uniqueId}${ext}`;
    const filepath = path.join(this.uploadDir, filename);

    // Save file
    await fs.writeFile(filepath, buffer);

    // Return file URL
    const url = `/uploads/${filename}`;

    return {
      filename,
      url,
      size: buffer.length,
      mimetype: file.mimetype,
    };
  }

  async uploadMultipleImages(files) {
    const results = [];
    for (const file of files) {
      const result = await this.uploadImage(file);
      results.push(result);
    }
    return results;
  }

  async deleteImage(filename) {
    const filepath = path.join(this.uploadDir, filename);
    
    try {
      await fs.unlink(filepath);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }
  }
}

module.exports = { UploadService };
