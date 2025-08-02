import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { ContactService } from '../servicess/contact.service'; 
import { ContactFirestoreService } from '../servicess/contact-firestore.service'; 

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  constructor(
    private contactService: ContactService, 
    private contactFirestoreService: ContactFirestoreService 
  ) {}

  onSubmit(form: any) {
    if (form.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulario incompleto',
        text: 'Por favor, llena todos los campos obligatorios correctamente.',
        confirmButtonColor: '#3085d6',
      });
      return; 
    }

    const formData = {
      name: form.value.name,
      phone: form.value.phone,
      email: form.value.email,
      gender: form.value.gender,
      comments: form.value.comments,
      privacyAccepted: form.value.privacy
    };

    
    this.contactFirestoreService.saveContact(formData)
      .then(() => {
        Swal.fire({
          icon: 'success',
          title: '¡Mensaje enviado!',
          text: 'Tu formulario se envió correctamente. Te contactaremos pronto.',
          confirmButtonColor: '#28a745',
          timer: 3000
        });
        form.reset(); 
      })
      .catch((firestoreError) => {
        console.error('Error en Firestore: ', firestoreError);
        
     
        this.contactService.saveContact(formData)
          .then(() => {
            Swal.fire({
              icon: 'success',
              title: '¡Mensaje enviado!',
              text: 'Tu formulario se envió correctamente. Te contactaremos pronto.',
              confirmButtonColor: '#28a745',
              timer: 3000
            });
            form.reset(); 
          })
          .catch((realtimeError) => {
            console.error('Error en Realtime Database: ', realtimeError);
            
           
            Swal.fire({
              icon: 'error',
              title: 'Error de conexión',
              text: 'No se pudo enviar tu mensaje. Verifica tu conexión a internet e inténtalo de nuevo.',
              confirmButtonColor: '#dc3545',
            });
          });
      });
  }
}