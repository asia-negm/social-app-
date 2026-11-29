import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { INotifications } from '../../models/INotifications/inotifications.interface';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class NotificationsService {
  private _HttpClient = inject(HttpClient);
  notifications = signal<INotifications []>([])

  getNotitifications(){
    return this._HttpClient.get(
      `${environment.baseURL}/notifications?unread=false&page=1&limit=10`,
     {
        headers: {
          token: localStorage.getItem('token') ?? '',
        },
      }
    )
  }

}
