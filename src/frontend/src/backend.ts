export interface backendInterface {}

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
  actorOptions?: Record<string, unknown>;
}

export class ExternalBlob {
  private url?: string;
  private bytes?: Uint8Array;
  onProgress?: (progress: number) => void;

  static fromURL(url: string): ExternalBlob {
    const blob = new ExternalBlob();
    blob.url = url;
    return blob;
  }

  async getBytes(): Promise<Uint8Array> {
    if (this.bytes) return this.bytes;
    if (this.url) {
      const res = await fetch(this.url);
      const buf = await res.arrayBuffer();
      return new Uint8Array(buf);
    }
    return new Uint8Array();
  }

  getURL(): string | undefined {
    return this.url;
  }
}

export function createActor(
  _canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): backendInterface {
  return {};
}
