import { HttpClient } from "@angular/common/http";
import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  PLATFORM_ID,
  inject,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-emp-task",
  imports: [FormsModule],
  templateUrl: "./emp-task.component.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./emp-task.component.css",
})
export class EmpTaskComponent implements OnInit {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private messageTimer: any;

  // Backend Express 5 API base URL
  apiRoot = "http://localhost:8000";
  EmployeeArray: any[] = [];

  // Form fields bound to emp-task.component.html
  name = "";
  email = "";
  phone = "";
  currentEmployeeID = ""; // Empty ('') = Create mode; Populated (_id) = Update mode

  // Alert banner messages displayed above the form
  errorMessage = "";
  successMessage = "";

  ngOnInit(): void {
    // Only fetch employee records in the browser (prevents SSR server fetch errors)
    if (isPlatformBrowser(this.platformId)) {
      this.getAllEmployee();
    }
  }

  /** Fetches all employee records from MongoDB via Express API */
  getAllEmployee(): void {
    this.http.get(`${this.apiRoot}/user/getAll`).subscribe({
      next: (resultData: any) => {
        this.EmployeeArray = resultData.data;
      },
      error: () => {
        this.showError("Failed to load employees from the server.");
      },
    });
  }

  /** Populates the form with an existing row and switches the button to Update mode */
  setUpdate(emp: any): void {
    this.clearMessages();
    this.name = emp.name ?? "";
    this.email = emp.email ?? "";
    this.phone = emp.phone ?? "";
    this.currentEmployeeID = emp._id;
  }

  /** Validates required fields and routes to Create (register) or Update (updataRecords) */
  save(): void {
    if (!this.name.trim() || !this.email.trim()) {
      this.showError("Please enter both Name and Email before submitting.");
      return;
    }

    if (this.currentEmployeeID === "") {
      this.register();
    } else {
      this.updataRecords();
    }
  }

  /** Sends POST /user/create to add a new employee */
  register(): void {
    this.clearMessages();
    const bodyData = {
      name: this.name,
      email: this.email,
      phone: this.phone,
    };
    this.http.post(`${this.apiRoot}/user/create`, bodyData).subscribe({
      next: () => {
        this.getAllEmployee();
        this.resetForm();
        this.showSuccess("Employee added successfully.");
      },
      error: (err) => {
        this.showError(
          this.formatError(err, "Failed to add employee. Please try again."),
        );
      },
    });
  }

  /** Sends PUT /user/update/:id to update the selected employee */
  updataRecords(): void {
    this.clearMessages();
    const bodyData = {
      name: this.name,
      email: this.email,
      phone: this.phone,
    };
    this.http
      .put(`${this.apiRoot}/user/update/${this.currentEmployeeID}`, bodyData)
      .subscribe({
        next: () => {
          this.getAllEmployee();
          this.resetForm();
          this.showSuccess("Employee updated successfully.");
        },
        error: (err) => {
          this.showError(
            this.formatError(
              err,
              "Failed to update employee. Please try again.",
            ),
          );
        },
      });
  }

  /** Sends DELETE /user/delete/:id and resets the form */
  setDelete(emp: any): void {
    this.clearMessages();
    this.http.delete(`${this.apiRoot}/user/delete/${emp._id}`).subscribe({
      next: () => {
        this.getAllEmployee();
        this.resetForm();
        this.showSuccess("Employee deleted successfully.");
      },
      error: (err) => {
        this.showError(this.formatError(err, "Failed to delete employee."));
      },
    });
  }

  /** Clears form inputs, exits Update mode, and dismisses active alerts */
  resetForm(): void {
    this.name = "";
    this.email = "";
    this.phone = "";
    this.currentEmployeeID = "";
    this.clearMessages();
  }

  /** Clears both alert banners and cancels any pending auto-hide timer */
  clearMessages(): void {
    clearTimeout(this.messageTimer);
    this.errorMessage = "";
    this.successMessage = "";
  }

  /** Displays a green success banner that auto-hides after 4 seconds */
  private showSuccess(msg: string): void {
    this.errorMessage = "";
    this.successMessage = msg;
    this.autoHideMessage();
  }

  /** Displays a red error banner that auto-hides after 4 seconds */
  private showError(msg: string): void {
    this.successMessage = "";
    this.errorMessage = msg;
    this.autoHideMessage();
  }

  /** Automatically clears banners after 4 seconds */
  private autoHideMessage(): void {
    clearTimeout(this.messageTimer);
    this.messageTimer = setTimeout(() => {
      this.clearMessages();
    }, 4000);
  }

  /** Translates backend/MongoDB errors (e.g., E11000 duplicate email) into readable text */
  private formatError(err: any, fallback: string): string {
    const rawMsg = err?.error?.message || "";
    if (rawMsg.includes("E11000") || err?.status === 409) {
      return "This email is already registered.";
    }
    return rawMsg || fallback;
  }
}
