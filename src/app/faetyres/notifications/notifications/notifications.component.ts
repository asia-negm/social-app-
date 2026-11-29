import { Component, inject, OnInit } from '@angular/core';
import { NotificationsService } from '../../../core/services/notifications/notifications.service';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css',
})
export class NotificationsComponent implements OnInit{
private _NotificationsService = inject(NotificationsService);
notifications = this._NotificationsService.notifications;

ngOnInit(): void {
  
}


}
