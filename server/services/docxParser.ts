import mammoth from 'mammoth';

/**
 * Extracts raw text from a DOCX buffer.
 * @param buffer File buffer from multer
 * @returns Extracted string content
 */
export async function parseDocx(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value || '';
  } catch (error) {
    console.error('Error parsing DOCX:', error);
    throw new Error('Failed to parse DOCX document. Please ensure it is not corrupted.');
  }
}
