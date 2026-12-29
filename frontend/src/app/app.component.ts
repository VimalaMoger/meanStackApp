import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { EmpTaskComponent } from "./emp-task/emp-task.component";

@Component({
  selector: "app-root",
  imports: [EmpTaskComponent],
  templateUrl: "./app.component.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./app.component.css",
})
export class AppComponent {
  title = "frontend";
}
