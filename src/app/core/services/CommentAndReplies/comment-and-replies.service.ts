import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { IComment } from '../../models/icomment.interface';

@Injectable({
  providedIn: 'root',
})
export class CommentAndRepliesService {
    private readonly _HttpClient = inject(HttpClient);
    comments = signal<IComment[]>([])

    private getHeaders(){
      return{
        headers:{
                  token:localStorage.getItem('token') ?? ''
        }
      }
    }

  getPostComments(postId: string): Observable<any> {
      return this._HttpClient.get(`${environment.baseURL}/posts/${postId}/comments`);

  }
  CreateComment(postId:string , data:FormData):Observable<any>{
    return this._HttpClient.post(`${environment.baseURL}/posts/${postId}/comments` , data )
  }

  GetCommentReplies(postId:string , commentId:string):Observable<any>{
    return this._HttpClient.get(`${environment.baseURL}/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`)
  }

  CreateReply(postId:string , commentId:string , data:FormData):Observable<any>{
    return this._HttpClient.post(`${environment.baseURL}/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`, data)
  }

  UpdateComment(postId:string , commentId:string , data:FormData):Observable<any>{
    return this._HttpClient.put(`${environment.baseURL}${postId}/comments/${commentId}`, data)
  }
  DeleteComment(postId:string , commentId:string ):Observable<any>{
    return this._HttpClient.delete(`${environment.baseURL}/posts/${postId}/comments/${commentId}`)
  }
  LikeUnlikeComment(postId:string , commentId:string, data:FormData ):Observable<any>{
    return this._HttpClient.put(`${environment.baseURL}/posts/${postId}/comments/${commentId}/like` ,data)
  }
}
