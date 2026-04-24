export interface CloudStorageConfig {
  provider: 'aliyun' | 'tencent' | 'qiniu' | 'aws';
  accessKeyId: string;
  accessKeySecret: string;
  bucket: string;
  region: string;
  endpoint?: string;
}

export interface UploadResult {
  success: boolean;
  url?: string;
  key?: string;
  error?: string;
}

export interface FileInfo {
  key: string;
  url: string;
  size: number;
  lastModified: Date;
  contentType: string;
}

class CloudStorageService {
  private config: CloudStorageConfig | null = null;
  private initialized: boolean = false;

  init(config: CloudStorageConfig): void {
    this.config = config;
    this.initialized = true;
    console.log(`CloudStorage initialized with provider: ${config.provider}`);
  }

  private checkInitialized(): void {
    if (!this.initialized || !this.config) {
      throw new Error('CloudStorage service not initialized. Call init() first.');
    }
  }

  async uploadFile(
    file: File | Blob,
    directory: string = 'uploads',
    fileName?: string
  ): Promise<UploadResult> {
    this.checkInitialized();
    
    try {
      const timestamp = Date.now();
      const randomId = Math.random().toString(36).substring(2, 8);
      const extension = file instanceof File 
        ? file.name.split('.').pop() || 'jpg'
        : 'jpg';
      const finalFileName = fileName || `${directory}/${timestamp}-${randomId}.${extension}`;

      console.log(`Uploading to ${this.config!.provider}: ${finalFileName}`);
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockUrl = `https://${this.config!.bucket}.${this.config!.region}.${this.getProviderDomain()}/${finalFileName}`;

      return {
        success: true,
        url: mockUrl,
        key: finalFileName,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  async uploadMultipleFiles(
    files: (File | Blob)[],
    directory: string = 'uploads'
  ): Promise<UploadResult[]> {
    const results: UploadResult[] = [];
    
    for (const file of files) {
      const result = await this.uploadFile(file, directory);
      results.push(result);
    }
    
    return results;
  }

  async deleteFile(key: string): Promise<{ success: boolean; error?: string }> {
    this.checkInitialized();
    
    try {
      console.log(`Deleting file from ${this.config!.provider}: ${key}`);
      await new Promise(resolve => setTimeout(resolve, 200));
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Delete failed',
      };
    }
  }

  async getFileUrl(key: string, expiresIn: number = 3600): Promise<string> {
    this.checkInitialized();
    
    const baseUrl = `https://${this.config!.bucket}.${this.config!.region}.${this.getProviderDomain()}/${key}`;
    return `${baseUrl}?expires=${Date.now() + expiresIn * 1000}`;
  }

  async listFiles(prefix?: string): Promise<FileInfo[]> {
    this.checkInitialized();
    
    console.log(`Listing files from ${this.config!.provider} with prefix: ${prefix || 'none'}`);
    
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return [
      {
        key: 'uploads/1234567890-image.jpg',
        url: `https://${this.config!.bucket}.${this.config!.region}.${this.getProviderDomain()}/uploads/1234567890-image.jpg`,
        size: 1024000,
        lastModified: new Date(),
        contentType: 'image/jpeg',
      },
    ];
  }

  private getProviderDomain(): string {
    if (!this.config) return '';
    
    const domains: Record<CloudStorageConfig['provider'], string> = {
      aliyun: 'aliyuncs.com',
      tencent: 'myqcloud.com',
      qiniu: 'qiniucdn.com',
      aws: 'amazonaws.com',
    };
    
    return domains[this.config.provider];
  }

  generateUploadPolicy(directory: string = 'uploads'): {
    uploadUrl: string;
    formData: Record<string, string>;
    fileUrl: string;
  } {
    this.checkInitialized();
    
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 8);
    const key = `${directory}/${timestamp}-${randomId}`;
    
    return {
      uploadUrl: `https://${this.config!.bucket}.${this.config!.region}.${this.getProviderDomain()}`,
      formData: {
        key,
        'Content-Type': 'image/jpeg',
      },
      fileUrl: `https://${this.config!.bucket}.${this.config!.region}.${this.getProviderDomain()}/${key}`,
    };
  }
}

export const cloudStorage = new CloudStorageService();

export const initCloudStorage = (config: CloudStorageConfig): void => {
  cloudStorage.init(config);
};

export default cloudStorage;
