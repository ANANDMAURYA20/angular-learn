import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-signup',
    imports: [FormsModule],
    templateUrl: './signup.html',
    styleUrl: './signup.css',
})

export class SignupComponent{
    title:string="signup page";

    formData:any = {
    username: '',
    email: ''
};

handleSubmit() {
    console.log("Form Submitted!");
    console.log(this.formData);  // shows values
}

}
