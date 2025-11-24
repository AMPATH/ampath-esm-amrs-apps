import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
})
export class ReportsComponent {
  reports = [
    { name: 'ANC summary', description: 'Snapshot of active antenatal patients.' },
    { name: 'Lab follow ups', description: 'Patients waiting on test results.' },
    { name: 'Return visits', description: 'Visits scheduled in the next 7 days.' },
  ];
}

