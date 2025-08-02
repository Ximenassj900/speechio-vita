import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Injectable({
  providedIn: 'root'
})
export class ContactFirestoreService {
  constructor(private firestore: AngularFirestore) {}

  saveContact(data: any) {
    return this.firestore.collection('contacts').add(data);
  }
}
