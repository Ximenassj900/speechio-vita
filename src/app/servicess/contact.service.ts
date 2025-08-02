import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  constructor(private db: AngularFireDatabase) {}

  saveContact(data: any) {
    return this.db.list('contacts').push(data);
  }
}
