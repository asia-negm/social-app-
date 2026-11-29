import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../../../../../core/services/Posts/post.service';
import { IPost } from '../../../../../core/models/Post/ipost.interface';

@Component({
  selector: 'app-left-side',
  imports: [],
  templateUrl: './left-side.component.html',
  styleUrl: './left-side.component.css',
})
export class LeftSideComponent  {
    private _PostService = inject(PostService)
      myPosts = signal<IPost[]>([])

      getMyPosts(): void {
  const userInfo = localStorage.getItem('userInfo');

  if (!userInfo) return;

  const userId = JSON.parse(userInfo)._id;
  this.loadMyPosts(userId);
}



  loadMyPosts(userId:string):void{
    this._PostService.GetUserPosts(userId).subscribe({
      next:(res) =>{
        this.myPosts.set(res.data.posts)
      },
      error:(err)=>{
    console.error('Posts request failed:', err)
      },
    });  }

}
