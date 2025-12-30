import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../shared/models/student';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  constructor(
    private _matDialog: MatDialog,
    private _snackbar: MatSnackBar
  ) { }
  stdArr: Array<Istd> = [
    {
      fname: 'John',
      lname: 'Doe',
      email: 'john@gmail.com',
      contact: 1234567890,
      id: '123'
    },
    {
      fname: 'May',
      lname: 'Doe',
      email: 'May@gmail.com',
      contact: 2233444567,
      id: '124'
    },
    {
      fname: 'June',
      lname: 'Doe',
      email: 'June@gmail.com',
      contact: 2334567890,
      id: '125'
    }
  ]

  isInEditMode: boolean = false
  editId: string = '';
  
  


  @ViewChild('fname') fname !: ElementRef
  @ViewChild('lname') lname !: ElementRef
  @ViewChild('email') email !: ElementRef
  @ViewChild('contact') contact !: ElementRef
  ngOnInit(): void { }

  uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
      /[xy]/g,
      character => {
        const random = (Math.random() * 16) | 0
        const value = character === 'x' ? random : (random & 0x3) | 0x8
        return value.toString(16)
      }
    )
  }

  onstdAdd() {
    if (
      this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.contact.nativeElement.value
    ) {
      let STD_OBJ: Istd = {
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        id: this.uuid()
      }
      {
        this.fname.nativeElement.value = ''
        this.lname.nativeElement.value = ''
        this.email.nativeElement.value = ''
        this.contact.nativeElement.value = ''

        console.log(STD_OBJ)
        this.stdArr.push(STD_OBJ)

      }
    }

  }

  trackById(index: number, item: Istd) {
    return item.id
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig();
    matConfig.disableClose = true;
    // matConfig.width = '550px';
    matConfig.width = '500px';
    let MatdialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    
    MatdialogRef.afterClosed()
      .subscribe((res) => {
        if (res) {

          let getIndex = this.stdArr.findIndex(std => std.id === id)
          console.log(getIndex)
          let std = this.stdArr.splice(getIndex, 1)
          this._snackbar.open(`The student ${std[0].fname} ${std[0].lname} with id ${id} is removed successfully !!!`, 'Close', {
            horizontalPosition: 'right',
            verticalPosition: 'bottom',
            duration: 2000
          })


        }
        
      })

  }

  onEdit(std: Istd) {
    this.editId = std.id

    this.fname.nativeElement.value = std.fname
    this.lname.nativeElement.value = std.lname
    this.contact.nativeElement.value = std.contact
    this.email.nativeElement.value = std.email

    this.isInEditMode = true
  }

  onUpdate() {
    let updated_Obj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      contact: this.contact.nativeElement.value,
      email: this.email.nativeElement.value,
      id: this.editId
    }

    this.fname.nativeElement.value = ''
    this.lname.nativeElement.value = ''
    this.contact.nativeElement.value = ''
    this.email.nativeElement.value = ''

    let getIndex = this.stdArr.findIndex(s => s.id === this.editId)

    let std1 = this.stdArr[getIndex] = updated_Obj

    this.isInEditMode = false
    this._snackbar.open(`The Student With id ${this.editId} is Updated successfully !!!`, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      duration: 2000
    })
  }

}
