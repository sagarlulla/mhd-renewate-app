import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from "@angular/forms";
import { HttpClient } from "@angular/common/http";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'frontend';

  student: FormGroup;
  // student = new FormGroup({
  //   img: new FormControl(null, Validators.required),
  //   roll: new FormControl('', Validators.required),
  //   fullname: new FormControl('', [Validators.required, Validators.maxLength(255)]),
  //   addr: new FormControl('', [Validators.required, Validators.maxLength(255)]),
  //   phone: new FormControl('', [Validators.required, Validators.maxLength(10), Validators.minLength(10)])
  // });
  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.student = this.fb.group({
      fullname: [''],
      img: [null],
      roll: [''],
      phone: [''],
      addr: [''],
    });
  }
  ngOnInit() {}
  uploadFile(event) {
    
    // if(event.target.files.length > 0) {
    //   const file = event.target.files[0];
    //   this.student.get('img').setValue(file);
    // }

    const file = (event.target as HTMLInputElement).files[0];
    this.student.patchValue({
      img: file
    });
    this.student.get('img').updateValueAndValidity();
    
  }
  saveForm() {
    var formData: any = new FormData();
    formData.append('img', this.student.get('img').value);
    formData.append('roll', this.student.get('roll').value);
    formData.append('fullname', this.student.get('fullname').value);
    formData.append('addr', this.student.get('addr').value);
    formData.append('phone', this.student.get('phone').value);

    this.http.post<any>('http://localhost:8080/student/', formData).subscribe(
      (response) => console.log(response),
      (error) => console.error(error)
    );
    return this.student.reset();
  }
}
