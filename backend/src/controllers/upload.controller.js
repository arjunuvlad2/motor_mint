const { UploadService } = require('../services/upload.service');
const { sendResponse } = require('../utils/response');

class UploadController {
  constructor() {
    this.uploadService = new UploadService();
  }

  async uploadImage(request, reply) {
    const data = await request.file();
    if (!data) {
      return reply.status(400).send({
        success: false,
        error: 'No file uploaded',
      });
    }
    const result = await this.uploadService.uploadImage(data);
    return sendResponse(reply, 201, result, 'Image uploaded successfully');
  }

  async uploadMultipleImages(request, reply) {
    const files = [];
    try {
      const parts = request.files();
      for await (const part of parts) {
        if (part.file) {
          files.push(part);
        }
      }
    } catch (err) {
      return reply.status(400).send({
        success: false,
        error: err.message || 'Failed to parse upload',
      });
    }
    if (files.length === 0) {
      return reply.status(400).send({
        success: false,
        error: 'No files uploaded',
      });
    }
    const results = await this.uploadService.uploadMultipleImages(files);
    return sendResponse(reply, 201, results, 'Images uploaded successfully');
  }

  async deleteImage(request, reply) {
    const { filename } = request.params;
    if (!filename) {
      return reply.status(400).send({
        success: false,
        error: 'Filename required',
      });
    }
    await this.uploadService.deleteImage(filename);
    return sendResponse(reply, 200, null, 'Image deleted successfully');
  }
}

module.exports = { UploadController };
