import { ApiClient } from '../../../framework/api/ApiClient';
export class BookingClient {
 private readonly api = new ApiClient();
 list(){return this.api.get<Array<{bookingid:number}>>('/booking');}
 create(body:object){return this.api.post<{bookingid:number}>('/booking',body);}
}