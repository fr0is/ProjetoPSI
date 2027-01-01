import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

// Modulos de que os componentes e servicos precisam nos testes
export const TEST_IMPORTS = [HttpClientTestingModule, RouterTestingModule, FormsModule, ReactiveFormsModule];
