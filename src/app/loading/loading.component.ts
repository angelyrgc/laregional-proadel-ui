import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { LoadingService } from '../services/loading.service';
import { BehaviorSubject } from 'rxjs';

@Component({
    selector: 'app-loading',
    templateUrl: './loading.component.html',
    styleUrls: ['./loading.component.scss'],
    standalone: false
})
export class LoadingComponent implements OnInit {




  constructor(private loadingService: LoadingService) {}

  ngOnInit() {
    
     
  }
}


