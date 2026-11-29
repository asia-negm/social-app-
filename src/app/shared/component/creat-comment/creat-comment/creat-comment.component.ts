import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-creat-comment',
  imports: [],
  templateUrl: './creat-comment.component.html',
  styleUrl: './creat-comment.component.css',
})
export class CreatCommentComponent {
  content = signal('');
}
