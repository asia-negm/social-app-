import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommentAndRepliesService } from '../../../../core/services/CommentAndReplies/comment-and-replies.service';

@Component({
  selector: 'app-creat-comment',
  imports: [FormsModule],
  templateUrl: './creat-comment.component.html',
  styleUrl: './creat-comment.component.css',
})
export class CreatCommentComponent {
  content = signal('');
  postId = input.required<string>();
  commentCreated = output<void>();
  submitting = signal(false);
  errorMessage = signal('');

  private commentService = inject(CommentAndRepliesService);

  submitComment(): void {
    const content = this.content().trim();
    if (!content || this.submitting()) return;

    const formData = new FormData();
    formData.append('content', content);
    this.submitting.set(true);
    this.errorMessage.set('');

    this.commentService.CreateComment(this.postId(), formData).subscribe({
      next: () => {
        this.content.set('');
        this.submitting.set(false);
        this.commentCreated.emit();
      },
      error: (error) => {
        const errors = error?.error?.errors;
        this.errorMessage.set(Array.isArray(errors) && errors.length
          ? errors.join(' ')
          : error?.error?.message || 'Could not post your comment. Please try again.');
        this.submitting.set(false);
      },
    });
  }
}
