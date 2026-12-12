export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH';
// Generic transport; business endpoints belong in test clients.
export class ApiClient {
  constructor(private readonly baseUrl?: string) {}
  request<T>(method: HttpMethod, path: string, body?: object, headers: Record<string,string> = {}) {
    return cy.env(['apiBaseUrl']).then(env => cy.request<T>({method,url: (this.baseUrl || env.apiBaseUrl || (()=>{throw new Error('API base URL is required');})()).replace(/\/$/,'') + '/' + path.replace(/^\//,''),body,headers,failOnStatusCode:false,retryOnNetworkFailure:method==='GET',retryOnStatusCodeFailure:false,log:false}));
  }
  get<T>(path:string,headers?:Record<string,string>) {return this.request<T>('GET',path,undefined,headers);}
  post<T>(path:string,body:object,headers?:Record<string,string>) {return this.request<T>('POST',path,body,headers);}
  put<T>(path:string,body:object,headers?:Record<string,string>) {return this.request<T>('PUT',path,body,headers);}
  patch<T>(path:string,body:object,headers?:Record<string,string>) {return this.request<T>('PATCH',path,body,headers);}
}