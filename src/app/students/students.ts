import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  standalone: true,
  templateUrl: './students.html',
  styleUrls: ['./students.css'],
})
export class StudentsComponent {
  students = [
    { id: 1, name: 'Giorgi' },
    { id: 2, name: 'Nino' },
    { id: 3, name: 'Luka' },
  ];
}
