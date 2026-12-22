import {
  PosApiError,
  environment,
  looksLikeFailureText,
  parseJsonOrTextError
} from "./chunk-MNW2R74O.js";
import {
  BrowserModule,
  CommonModule,
  Component,
  HTTP_INTERCEPTORS,
  HttpClient,
  HttpContextToken,
  HttpErrorResponse,
  HttpParams,
  Injectable,
  IonApp,
  IonRouterOutlet,
  IonicModule,
  IonicRouteStrategy,
  NgModule,
  Optional,
  PosStateService,
  PreloadAllModules,
  RouteReuseStrategy,
  Router,
  RouterModule,
  SkipSelf,
  catchError,
  finalize,
  inject,
  map,
  of,
  platformBrowser,
  provideHttpClient,
  setClassMetadata,
  shareReplay,
  switchMap,
  throwError,
  withInterceptorsFromDi,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject
} from "./chunk-YMDGW5JY.js";
import "./chunk-B4ALWZZG.js";
import "./chunk-7T2WXWTL.js";
import "./chunk-ZTFOERK3.js";
import "./chunk-UGUZQALC.js";
import "./chunk-ELCIVIEU.js";
import "./chunk-M5U6UJZG.js";
import "./chunk-KY4QYCXR.js";
import "./chunk-IKTBTO32.js";
import "./chunk-26J6L4SP.js";
import "./chunk-SRKKWA4J.js";
import "./chunk-UYGQ5UG5.js";
import "./chunk-TRZWLQXI.js";
import "./chunk-EH6MF6TM.js";
import "./chunk-V727O2QA.js";
import "./chunk-HCYEB4TZ.js";
import "./chunk-O3ZUWIRN.js";
import "./chunk-NERAVKD2.js";
import "./chunk-ATNGXJ3M.js";
import "./chunk-VBPNK3PZ.js";
import "./chunk-PRJWMHOI.js";
import "./chunk-NTFRDR5S.js";

// src/app/app.component.ts
var _AppComponent = class _AppComponent {
  constructor() {
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: false, decls: 2, vars: 0, template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-app");
    \u0275\u0275element(1, "ion-router-outlet");
    \u0275\u0275elementEnd();
  }
}, dependencies: [IonApp, IonRouterOutlet], styles: ["\n/*# sourceMappingURL=app.component.css.map */"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: false, template: "<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n", styles: ["/* src/app/app.component.scss */\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "pos/src/app/app.component.ts", lineNumber: 9 });
})();

// src/app/core/auth.guard.ts
var authGuard = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.isAuthenticated ? true : router.createUrlTree(["/login"]);
};

// src/app/app-routing.module.ts
var redirectIfAuthenticatedGuard = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.isAuthenticated ? router.createUrlTree(["/find"]) : true;
};
var requireCustomerGuard = () => {
  const posState = inject(PosStateService);
  const router = inject(Router);
  return posState.selectedCustomer ? true : router.createUrlTree(["/find"]);
};
var routes = [
  {
    path: "",
    redirectTo: "find",
    pathMatch: "full"
  },
  {
    path: "login",
    canActivate: [redirectIfAuthenticatedGuard],
    loadChildren: () => import("./login.module-MYSM7PQY.js").then((m) => m.LoginPageModule)
  },
  {
    path: "find",
    canActivate: [authGuard],
    loadChildren: () => import("./find.module-FCWIVBGO.js").then((m) => m.FindPageModule)
  },
  {
    path: "member",
    canActivate: [authGuard, requireCustomerGuard],
    loadChildren: () => import("./member.module-OOQJ5Y6H.js").then((m) => m.MemberPageModule)
  },
  {
    path: "**",
    redirectTo: "find"
  }
];
var _AppRoutingModule = class _AppRoutingModule {
};
_AppRoutingModule.\u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppRoutingModule)();
};
_AppRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
_AppRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }), RouterModule] });
var AppRoutingModule = _AppRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/core/core.module.ts
var _CoreModule = class _CoreModule {
  constructor(parentModule) {
    if (parentModule) {
      throw new Error("CoreModule is already loaded. Import it only in AppModule.");
    }
  }
};
_CoreModule.\u0275fac = function CoreModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CoreModule)(\u0275\u0275inject(_CoreModule, 12));
};
_CoreModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _CoreModule });
_CoreModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule] });
var CoreModule = _CoreModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CoreModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule]
    }]
  }], () => [{ type: CoreModule, decorators: [{
    type: Optional
  }, {
    type: SkipSelf
  }] }], null);
})();

// src/app/core/jwt-token.service.ts
var _JwtTokenService = class _JwtTokenService {
  constructor() {
    this.http = inject(HttpClient);
    this.cachedToken = null;
    this.inFlight$ = null;
  }
  getToken(forceRefresh = false) {
    if (!forceRefresh && this.cachedToken) {
      return of(this.cachedToken);
    }
    if (this.inFlight$) {
      return this.inFlight$;
    }
    const userName = environment.jwtUserName?.trim() ?? "";
    const password = environment.jwtPassword?.trim() ?? "";
    if (!userName || !password) {
      return throwError(() => new PosApiError("API JWT credentials are missing. Configure src/environments/environment.local.ts and run npm run start:local."));
    }
    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, "");
    const params = new HttpParams().set("UserName", userName).set("Password", password);
    const request$ = this.http.post(`${baseUrl}/api/JWTToken/Post`, null, {
      params,
      responseType: "text"
    }).pipe(map((rawBody) => {
      const token = this.extractToken(rawBody);
      this.cachedToken = token;
      return token;
    }), catchError((error) => {
      this.cachedToken = null;
      if (error instanceof PosApiError) {
        return throwError(() => error);
      }
      if (error instanceof HttpErrorResponse) {
        const detail = typeof error.error === "string" ? parseJsonOrTextError(error.error, "Unable to obtain API access token.") : "Unable to obtain API access token.";
        return throwError(() => new PosApiError(detail, error.status));
      }
      return throwError(() => new PosApiError("Unable to obtain API access token."));
    }), finalize(() => {
      this.inFlight$ = null;
    }), shareReplay({ bufferSize: 1, refCount: false }));
    this.inFlight$ = request$;
    return request$;
  }
  clearToken() {
    this.cachedToken = null;
  }
  extractToken(rawBody) {
    const trimmed = rawBody?.trim() ?? "";
    if (!trimmed) {
      throw new PosApiError("API JWT endpoint returned an empty response.");
    }
    try {
      const parsed = JSON.parse(trimmed);
      const token = parsed.SuccessToken ?? parsed.successToken ?? "";
      if (token.trim()) {
        return token.trim();
      }
      throw new PosApiError("API JWT response did not include SuccessToken.");
    } catch (error) {
      if (error instanceof PosApiError) {
        throw error;
      }
      const message = looksLikeFailureText(trimmed) ? trimmed : "Unable to parse API JWT response.";
      throw new PosApiError(message, 200);
    }
  }
};
_JwtTokenService.\u0275fac = function JwtTokenService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JwtTokenService)();
};
_JwtTokenService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _JwtTokenService, factory: _JwtTokenService.\u0275fac, providedIn: "root" });
var JwtTokenService = _JwtTokenService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JwtTokenService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/core/jwt-auth.interceptor.ts
var RETRY_AFTER_AUTH = new HttpContextToken(() => false);
var _JwtAuthInterceptor = class _JwtAuthInterceptor {
  constructor() {
    this.jwtTokenService = inject(JwtTokenService);
  }
  intercept(req, next) {
    if (!this.shouldAttachToken(req.url)) {
      return next.handle(req);
    }
    return this.jwtTokenService.getToken().pipe(switchMap((token) => next.handle(req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    }))), catchError((error) => {
      if (error instanceof HttpErrorResponse && error.status === 401 && !req.context.get(RETRY_AFTER_AUTH)) {
        return this.jwtTokenService.getToken(true).pipe(switchMap((freshToken) => next.handle(req.clone({
          setHeaders: { Authorization: `Bearer ${freshToken}` },
          context: req.context.set(RETRY_AFTER_AUTH, true)
        }))));
      }
      return throwError(() => error);
    }));
  }
  shouldAttachToken(url) {
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes("/api/jwttoken/post")) {
      return false;
    }
    if (url.startsWith("/api/")) {
      return true;
    }
    const baseUrl = environment.apiBaseUrl.replace(/\/+$/, "").toLowerCase();
    if (!baseUrl) {
      return false;
    }
    return lowerUrl.startsWith(`${baseUrl}/api/`);
  }
};
_JwtAuthInterceptor.\u0275fac = function JwtAuthInterceptor_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _JwtAuthInterceptor)();
};
_JwtAuthInterceptor.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _JwtAuthInterceptor, factory: _JwtAuthInterceptor.\u0275fac });
var JwtAuthInterceptor = _JwtAuthInterceptor;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JwtAuthInterceptor, [{
    type: Injectable
  }], null, null);
})();

// src/app/app.module.ts
var _AppModule = class _AppModule {
};
_AppModule.\u0275fac = function AppModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppModule)();
};
_AppModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
_AppModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  provideHttpClient(withInterceptorsFromDi()),
  { provide: HTTP_INTERCEPTORS, useClass: JwtAuthInterceptor, multi: true }
], imports: [BrowserModule, IonicModule.forRoot(), CoreModule, AppRoutingModule] });
var AppModule = _AppModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppModule, [{
    type: NgModule,
    args: [{
      declarations: [AppComponent],
      imports: [BrowserModule, IonicModule.forRoot(), CoreModule, AppRoutingModule],
      providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        provideHttpClient(withInterceptorsFromDi()),
        { provide: HTTP_INTERCEPTORS, useClass: JwtAuthInterceptor, multi: true }
      ],
      bootstrap: [AppComponent]
    }]
  }], null, null);
})();

// src/main.ts
platformBrowser().bootstrapModule(AppModule).catch((err) => console.log(err));
//# debugId=f7d322c3-39ae-53b9-b434-e7bf7ba4b54f
//# sourceMappingURL=main.js.map
