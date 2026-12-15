import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { PostService } from '../../../../../core/services/Posts/post.service';
import { DatePipe } from '@angular/common';
import { PostCommentComponent } from '../comment/post-comment/post-comment.component';
import { RouterLink } from '@angular/router';
import { IPost } from '../../../../../core/models/Post/ipost.interface';
import { join } from 'node:path';
import { abort } from 'node:process';

@Component({
  selector: 'app-post',
  imports: [DatePipe, PostCommentComponent, RouterLink],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
})
export class PostComponent  {
  private _PostService =inject(PostService)
  posts =this._PostService.posts;
  post = input.required<IPost>()
  toggleMenu: boolean = false ;

  editedBody = ' ' ;

  togg(){
  this.toggleMenu = !this.toggleMenu;
  }
  onDelete(){
    this.toggleMenu = false ;
    this.deletePost(this.post()._id)
  }




  ngOnInit(): void {
  this._PostService.GetAllPosts().subscribe({
    error: (err) => {
      console.log('STATUS:', err.status);
      console.log('URL:', err.url);
      console.log('ERROR:', err.error);
    },
  });
}
deletePost(postId:string){
  this._PostService.DeletePost(postId).subscribe({
    next:() => {
     this.posts.update(list => list.filter(p => p._id !== postId));
        console.log(`Post ${postId} deleted.`);
    },
    error:(err)=>{
      console.error(`Error deleting post:` , err)
    }
  })
}

 onUpdate():void{
  const data = new FormData();
  data.append('body' , this.editedBody)
  }


updatePost(postId:string , data:FormData):void{
this._PostService.UpdatePost(postId , data).subscribe({
  next:() =>{
    console.log(`Post ${postId} updated`);
    this.toggleMenu = false ;
  },
  error:(err) =>{
    console.error('Error updating post:' , err)
  }
})
}


isMine(): boolean {
  const userInfo = localStorage.getItem('userInfo');

  if (!userInfo) return false;

  const currentUser = JSON.parse(userInfo);
  return currentUser._id === this.post().user._id;
}
}
