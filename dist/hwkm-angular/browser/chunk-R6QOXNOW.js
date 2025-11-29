import{a as j,b as H}from"./chunk-4NKQNBLY.js";import{a as N}from"./chunk-5AIPTAHH.js";import{e as V,f as L,h as z,r as O}from"./chunk-7XLXQUED.js";import{$a as n,Ga as E,La as M,Ua as T,Va as k,Wa as P,Y as _,Ya as I,Yb as R,Z as w,Za as $,_a as C,_b as B,ab as a,bb as c,fb as x,hb as p,jb as m,qb as A,rb as h,sb as D,tb as s,ub as g,vb as y,xa as r,xb as G}from"./chunk-NTCKAX7J.js";var q=(f,o)=>o.id,Y=(f,o)=>o.type;function W(f,o){if(f&1){let t=x();n(0,"button",98),p("click",function(){_(t);let i=m(2).$implicit,l=m();return w(l.uploadCommitteePolicyFile(i.id,"board"))}),c(1,"i",27),s(2," \u0631\u0641\u0639 \u0644\u0627\u0626\u062D\u0629 \u0639\u0645\u0644 "),a()}}function X(f,o){if(f&1){let t=x();n(0,"div",91)(1,"div",92),c(2,"i",93),n(3,"p",94),s(4,"\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0644\u0641\u0627\u062A \u0645\u0631\u0641\u0648\u0639\u0629"),a(),n(5,"div",95)(6,"button",96),p("click",function(){_(t);let i=m().$implicit,l=m();return w(l.uploadCommitteePolicyFile(i.id,"policy"))}),c(7,"i",27),s(8," \u0631\u0641\u0639 \u0633\u064A\u0627\u0633\u0629 "),a(),k(9,W,3,0,"button",97),a()()()}if(f&2){let t=m().$implicit;r(9),P(t.id==="audit"?9:-1)}}function K(f,o){if(f&1){let t=x();n(0,"div",99)(1,"div",102)(2,"div",103),c(3,"i",104),n(4,"span"),s(5),a()(),n(6,"div",105),s(7),a(),n(8,"div",106)(9,"button",107),p("click",function(){let i=_(t).$implicit,l=m(2).$implicit,d=m();return w(d.viewCommitteePolicyFile(l.id,i.type))}),c(10,"i",108),a(),n(11,"button",109),p("click",function(){let i=_(t).$implicit,l=m(2).$implicit,d=m();return w(d.downloadCommitteePolicyFile(l.id,i.type))}),c(12,"i",110),a(),n(13,"button",111),p("click",function(){let i=_(t).$implicit,l=m(2).$implicit,d=m();return w(d.uploadCommitteePolicyFile(l.id,i.type))}),c(14,"i",112),a(),n(15,"button",113),p("click",function(){let i=_(t).$implicit,l=m(2).$implicit,d=m();return w(d.deleteCommitteePolicyFile(l.id,i.type))}),c(16,"i",114),a()()()()}if(f&2){let t=o.$implicit,e=m(2).$implicit,i=m();C("ngClass","col-md-"+(i.getCommitteeFiles(e.id).length===1?"12":"6")),r(5),g(t.file.name),r(2),G(" ",t.fileTypeName," | \u0627\u0644\u062D\u062C\u0645: ",t.file.size," | \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ",t.file.date," ")}}function Q(f,o){if(f&1){let t=x();n(0,"button",98),p("click",function(){_(t);let i=m(2).$implicit,l=m();return w(l.uploadCommitteePolicyFile(i.id,"board"))}),c(1,"i",57),s(2," \u0625\u0636\u0627\u0641\u0629 \u0644\u0627\u0626\u062D\u0629 \u0639\u0645\u0644 "),a()}}function Z(f,o){if(f&1){let t=x();I(0,K,17,5,"div",99,Y),n(2,"div",100)(3,"div",101)(4,"button",96),p("click",function(){_(t);let i=m().$implicit,l=m();return w(l.uploadCommitteePolicyFile(i.id,"policy"))}),c(5,"i",57),s(6," \u0625\u0636\u0627\u0641\u0629 \u0633\u064A\u0627\u0633\u0629 "),a(),k(7,Q,3,0,"button",97),a()()}if(f&2){let t=m().$implicit,e=m();$(e.getCommitteeFiles(t.id)),r(7),P(t.id==="audit"&&!e.hasBoardFile(t.id)?7:-1)}}function ee(f,o){if(f&1){let t=x();n(0,"div",84)(1,"div",85)(2,"div",86),p("click",function(){let i=_(t).$implicit,l=m();return w(l.toggleCommitteeFiles(i.id))}),n(3,"div",87),c(4,"i"),a(),n(5,"h5"),s(6),a(),c(7,"i",88),a(),n(8,"div",89)(9,"div",90),k(10,X,10,1,"div",91)(11,Z,8,1),a()()()()}if(f&2){let t=o.$implicit,e=m();r(),T("data-committee",t.id),r(2),C("ngClass",t.color),r(),D("fas "+t.icon),r(2),g(t.name),r(),h("fa-chevron-up",e.expandedCommittees[t.id])("fa-chevron-down",!e.expandedCommittees[t.id]),C("id",t.id+"-files-icon"),r(),A("display",e.expandedCommittees[t.id]?"block":"none"),C("id",t.id+"-files"),r(2),P(e.getCommitteeFiles(t.id).length===0?10:11)}}var J=class f{constructor(o,t,e){this.translation=o;this.dataService=t;this.dialogService=e}activeSection="structure";policiesData={board:{title:"\u0633\u064A\u0627\u0633\u0627\u062A \u0645\u062C\u0644\u0633 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",files:[]},committee:{title:"\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0644\u062C\u0627\u0646",files:[]},internal:{title:"\u0627\u0644\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629",files:[]}};committeePolicies={audit:{id:"audit",name:"\u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",icon:"fa-search-dollar",color:"blue",files:{}},reward:{id:"reward",name:"\u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062A \u0648\u0627\u0644\u062A\u0631\u0634\u064A\u062D\u0627\u062A",icon:"fa-award",color:"green",files:{}},invest:{id:"invest",name:"\u0644\u062C\u0646\u0629 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631",icon:"fa-chart-line",color:"purple",files:{}},exec:{id:"exec",name:"\u0627\u0644\u0644\u062C\u0646\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u0629",icon:"fa-briefcase",color:"orange",files:{}}};expandedCommittees={};currentPolicyType="";previousReports=[];ngOnInit(){this.previousReports=JSON.parse(localStorage.getItem("previousReports")||"[]");let o=localStorage.getItem("committeePolicies");if(o){let t=JSON.parse(o);Object.keys(t).forEach(e=>{if(t[e]&&t[e].files){let i=t[e].files;Object.keys(i).forEach(l=>{i[l]&&i[l].name&&!i[l].fileId&&delete i[l]})}}),this.committeePolicies=t,localStorage.setItem("committeePolicies",JSON.stringify(this.committeePolicies))}}ngAfterViewInit(){window.governanceComponent=this,this.loadPreviousReports(),this.loadFilesFromStorage()}async loadFilesFromStorage(){let o=await this.dataService.fileStorage.getAllFiles("structure");if(o.length>0){let e=o[0],i=document.getElementById("structure-file-container");if(i){let l=(e.size/1024/1024).toFixed(2),d=new Date(e.uploadTime).toISOString().split("T")[0],u=this.dataService.getFileIcon(e.type);i.innerHTML=`
          <div class="file-item" data-file-id="${e.id}">
            <div class="file-info">
              <i class="${u} file-icon"></i>
              <div class="file-details">
                <h6>${e.name}</h6>
                <p>\u0627\u0644\u062D\u062C\u0645: ${l} MB | \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ${d}</p>
              </div>
            </div>
            <div class="file-actions">
              <button class="btn-action btn-view" onclick="window.dataService.viewFile('${e.id}')" title="\u0639\u0631\u0636">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${e.id}')" title="\u062A\u062D\u0645\u064A\u0644">
                <i class="fas fa-download"></i>
              </button>
              <button class="btn-action btn-delete" onclick="window.dataService.deleteStructureFile()" title="\u062D\u0630\u0641">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <button class="btn-action btn-upload" onclick="window.dataService.uploadFile('structure')">
            <i class="fas fa-upload me-2"></i> \u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0627\u0644\u0645\u0644\u0641
          </button>
        `}}let t=await this.dataService.fileStorage.getAllFiles("current-report");if(t.length>0){let e=t[0],i=document.getElementById("current-report-container");if(i){let l=(e.size/1024/1024).toFixed(2),d=new Date(e.uploadTime).toISOString().split("T")[0],u=this.dataService.getFileIcon(e.type);i.innerHTML=`
          <div class="row g-4">
            <div class="col-md-4" data-file-id="${e.id}">
              <div class="card file-card-with-actions">
                <div class="file-card-header">
                  <i class="${u} file-icon"></i>
                  <span>${e.name}</span>
                </div>
                <div class="file-actions mt-3">
                  <button class="btn-action btn-view" onclick="window.dataService.viewFile('${e.id}')" title="\u0639\u0631\u0636">
                    <i class="fas fa-eye"></i>
                  </button>
                  <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${e.id}')" title="\u062A\u062D\u0645\u064A\u0644">
                    <i class="fas fa-download"></i>
                  </button>
                  <button class="btn-action btn-delete" onclick="window.dataService.deleteCurrentReport()" title="\u062D\u0630\u0641">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `}}this.dataService.loadFilesToContainer("matrix-files","matrix")}toggleSection(o){let t=["structure","policies","reports","matrix"];this.dataService.toggleSection(o,t),this.activeSection===o?this.activeSection="":this.activeSection=o}openPoliciesModal(o){if(o==="committee"){this.openCommitteePoliciesModal();return}this.currentPolicyType=o;let t=this.policiesData[o];if(!t)return;let e=document.getElementById("policiesModal");if(!e)return;let i=document.getElementById("policiesModalTitle"),l=document.getElementById("policiesModalFiles"),d=document.getElementById("policiesModalUploadBtn");if(i&&(i.textContent=t.title),d&&d.setAttribute("data-policy-type",o),l)if(t.files.length===0)l.innerHTML=`
          <div class="text-center text-muted py-4">
            <p>\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0644\u0641\u0627\u062A \u0645\u0631\u0641\u0648\u0639\u0629</p>
            <button class="btn btn-primary mt-3" onclick="window.governanceComponent.uploadPolicyFile()">
              <i class="fas fa-upload me-2"></i> \u0631\u0641\u0639 \u0645\u0644\u0641 \u062C\u062F\u064A\u062F
            </button>
          </div>
        `;else{let S=o==="board"||o==="internal";l.innerHTML=S?t.files.map(v=>`
            <div class="file-item">
              <div class="file-info">
                <i class="fas fa-file-pdf file-icon"></i>
                <div class="file-details">
                  <h6>${v.name}</h6>
                  <p>\u0627\u0644\u062D\u062C\u0645: ${v.size} | \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ${v.date}</p>
                </div>
              </div>
              <div class="file-actions">
                <button class="btn-action btn-view" onclick="window.dataService.viewFile('${v.name}')" title="\u0639\u0631\u0636">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${v.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                  <i class="fas fa-download"></i>
                </button>
                <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="\u062D\u0630\u0641">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          `).join(""):t.files.map(v=>`
            <div class="col-md-4">
              <div class="card file-card-with-actions">
                <div class="file-card-header">
                  <i class="fas fa-file-pdf file-icon"></i>
                  <span>${v.name}</span>
                </div>
                <div class="file-actions mt-3">
                  <button class="btn-action btn-view" onclick="window.dataService.viewFile('${v.name}')" title="\u0639\u0631\u0636">
                    <i class="fas fa-eye"></i>
                  </button>
                  <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${v.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                    <i class="fas fa-download"></i>
                  </button>
                  <button class="btn-action btn-delete" onclick="window.dataService.deleteFileFromList(this)" title="\u062D\u0630\u0641">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          `).join("")}new bootstrap.Modal(e).show()}openCommitteePoliciesModal(){let o=document.getElementById("committeePoliciesModal");o&&(new bootstrap.Modal(o).show(),o.addEventListener("hidden.bs.modal",()=>{let e=document.querySelector(".modal-backdrop");e&&e.remove(),document.body.classList.remove("modal-open")}))}toggleCommitteeFiles(o){this.expandedCommittees[o]=!this.expandedCommittees[o]}getCommitteePoliciesList(){return Object.values(this.committeePolicies)}getCommitteeFiles(o){let t=this.committeePolicies[o];if(!t||!t.files)return[];let e={policy:{audit:"\u0633\u064A\u0627\u0633\u0629 \u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",reward:"\u0633\u064A\u0627\u0633\u0627\u062A \u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062A \u0648\u0627\u0644\u062A\u0631\u0634\u064A\u062D\u0627\u062A",invest:"\u0633\u064A\u0627\u0633\u0627\u062A \u0644\u062C\u0646\u0629 \u0627\u0644\u0627\u0633\u062A\u062B\u0645\u0627\u0631",exec:"\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0644\u062C\u0646\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u0629"},board:"\u0644\u0627\u0626\u062D\u0629 \u0639\u0645\u0644 \u0644\u062C\u0646\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629"};return Object.keys(t.files).map(l=>({type:l,file:t.files[l],fileTypeName:e[l]?.[o]||e[l]||l}))}hasBoardFile(o){return this.getCommitteeFiles(o).some(e=>e.type==="board")}viewCommitteePolicyFile(o,t){let i=this.committeePolicies[o]?.files?.[t];i&&(i.fileId?this.dataService.viewFile(i.fileId):this.dataService.viewFile(i.name))}downloadCommitteePolicyFile(o,t){let i=this.committeePolicies[o]?.files?.[t];i&&(i.fileId?this.dataService.downloadFile(i.fileId):this.dataService.downloadFile(i.name))}async deleteCommitteePolicyFile(o,t){let e=this.committeePolicies[o],i=e?.files?.[t];if(i&&await this.dialogService.confirm(this.translation.t("confirmDeleteFile")+": "+i.name+"\u061F",this.translation.t("confirmDelete"),this.translation.t("yes"),this.translation.t("cancel"))){if(i.fileId)try{await this.dataService.fileStorage.deleteFile(i.fileId)}catch(d){console.error("Error deleting file from storage:",d)}delete e.files[t],localStorage.setItem("committeePolicies",JSON.stringify(this.committeePolicies)),await this.dialogService.success(this.translation.t("fileDeletedSuccessfully"),this.translation.t("success")),this.openCommitteePoliciesModal()}}async uploadCommitteePolicyFile(o,t){let e=document.createElement("input");e.type="file",e.accept=".pdf,.doc,.docx",e.onchange=async i=>{let l=i.target.files[0];if(l)try{let d=this.committeePolicies[o];if(d&&d.files&&d.files[t]&&d.files[t].fileId)try{await this.dataService.fileStorage.deleteFile(d.files[t].fileId)}catch(F){console.error("Error deleting old file:",F)}let u=await this.dataService.fileStorage.uploadFile(l,`committee-${o}-${t}`),S=(l.size/1024/1024).toFixed(2),v=new Date().toISOString().split("T")[0];d&&d.files&&(d.files[t]={name:l.name,size:S+" MB",date:v,fileId:u},localStorage.setItem("committeePolicies",JSON.stringify(this.committeePolicies)),await this.dialogService.success(this.translation.t("fileUploadedSuccessfully")+": "+l.name,this.translation.t("success")),this.openCommitteePoliciesModal())}catch{await this.dialogService.error(this.translation.t("uploadError")||"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0631\u0641\u0639 \u0627\u0644\u0645\u0644\u0641",this.translation.t("error"))}},e.click()}async uploadPolicyFile(){let t=document.getElementById("policiesModalUploadBtn")?.getAttribute("data-policy-type")||this.currentPolicyType,e=document.createElement("input");e.type="file",e.accept=".pdf,.doc,.docx",e.onchange=async i=>{let l=i.target.files[0];if(l)try{let d=await this.dataService.fileStorage.uploadFile(l,`policy-${t}`),u=(l.size/1024/1024).toFixed(2),S=new Date().toISOString().split("T")[0],v=this.policiesData[t];if(v&&v.files){v.files.push({name:l.name,size:u+" MB",date:S,fileId:d});let F=document.getElementById("policiesModalFiles");if(F){let U=t==="board"||t==="internal";F.innerHTML=U?v.files.map(b=>`
                  <div class="file-item">
                    <div class="file-info">
                      <i class="fas fa-file-pdf file-icon"></i>
                      <div class="file-details">
                        <h6>${b.name}</h6>
                        <p>\u0627\u0644\u062D\u062C\u0645: ${b.size} | \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ${b.date}</p>
                      </div>
                    </div>
                    <div class="file-actions">
                      <button class="btn-action btn-view" onclick="window.dataService.viewFile('${b.fileId||b.name}')" title="\u0639\u0631\u0636">
                        <i class="fas fa-eye"></i>
                      </button>
                      <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${b.fileId||b.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                        <i class="fas fa-download"></i>
                      </button>
                      <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${t}', '${b.name}')" title="\u062D\u0630\u0641">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                `).join(""):v.files.map(b=>`
                    <div class="col-md-4">
                      <div class="card file-card-with-actions">
                        <div class="file-card-header">
                          <i class="fas fa-file-pdf file-icon"></i>
                          <span>${b.name}</span>
                        </div>
                        <div class="file-actions mt-3">
                          <button class="btn-action btn-view" onclick="window.dataService.viewFile('${b.fileId||b.name}')" title="\u0639\u0631\u0636">
                            <i class="fas fa-eye"></i>
                          </button>
                          <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${b.fileId||b.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                            <i class="fas fa-download"></i>
                          </button>
                          <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${t}', '${b.name}')" title="\u062D\u0630\u0641">
                            <i class="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  `).join("")}await this.dialogService.success(this.translation.t("fileUploadedSuccessfully")+": "+l.name,this.translation.t("success"))}}catch{await this.dialogService.error(this.translation.t("uploadError")||"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0631\u0641\u0639 \u0627\u0644\u0645\u0644\u0641",this.translation.t("error"))}},e.click()}async deletePolicyFileFromModal(o,t){if(await this.dialogService.confirm(this.translation.t("confirmDeleteFile")+": "+t+"\u061F",this.translation.t("confirmDelete"))){let i=this.policiesData[o];if(i&&i.files){i.files=i.files.filter(d=>d.name!==t);let l=document.getElementById("policiesModalFiles");if(l)if(i.files.length===0)l.innerHTML='<p class="text-center text-muted py-4">\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0644\u0641\u0627\u062A \u0645\u0631\u0641\u0648\u0639\u0629</p>';else{let d=o==="board"||o==="internal";l.innerHTML=d?i.files.map(u=>`
                <div class="file-item">
                  <div class="file-info">
                    <i class="fas fa-file-pdf file-icon"></i>
                    <div class="file-details">
                      <h6>${u.name}</h6>
                      <p>\u0627\u0644\u062D\u062C\u0645: ${u.size} | \u0627\u0644\u062A\u0627\u0631\u064A\u062E: ${u.date}</p>
                    </div>
                  </div>
                  <div class="file-actions">
                    <button class="btn-action btn-view" onclick="window.dataService.viewFile('${u.name}')" title="\u0639\u0631\u0636">
                      <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${u.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                      <i class="fas fa-download"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${o}', '${u.name}')" title="\u062D\u0630\u0641">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              `).join(""):i.files.map(u=>`
                  <div class="col-md-4">
                    <div class="card file-card-with-actions">
                      <div class="file-card-header">
                        <i class="fas fa-file-pdf file-icon"></i>
                        <span>${u.name}</span>
                      </div>
                      <div class="file-actions mt-3">
                        <button class="btn-action btn-view" onclick="window.dataService.viewFile('${u.name}')" title="\u0639\u0631\u0636">
                          <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${u.name}')" title="\u062A\u062D\u0645\u064A\u0644">
                          <i class="fas fa-download"></i>
                        </button>
                        <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePolicyFileFromModal('${o}', '${u.name}')" title="\u062D\u0630\u0641">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                `).join("")}await this.dialogService.success(this.translation.t("fileDeletedSuccessfully")||"\u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u0645\u0644\u0641 \u0628\u0646\u062C\u0627\u062D",this.translation.t("success"))}}}openAddPreviousReportModal(){let o=document.getElementById("addPreviousReportModal");o&&(new bootstrap.Modal(o).show(),o.addEventListener("hidden.bs.modal",()=>{let e=document.querySelector(".modal-backdrop");e&&e.remove(),document.body.classList.remove("modal-open")}))}async submitPreviousReport(){let o=document.getElementById("reportYear"),t=document.getElementById("reportFile");if(!o?.value||!t?.files?.[0]){await this.dialogService.warning(this.translation.t("enterYearAndUpload"),this.translation.t("warning"));return}let e=o.value,i=t.files[0],l=(i.size/1024/1024).toFixed(2),d={year:e,fileName:i.name,size:l+" MB",date:new Date().toISOString().split("T")[0]};this.previousReports.push(d),localStorage.setItem("previousReports",JSON.stringify(this.previousReports)),this.loadPreviousReports();let u=document.getElementById("addPreviousReportModal");if(u){let S=bootstrap.Modal.getInstance(u);S&&S.hide()}o.value="",t.value="",await this.dialogService.success(this.translation.t("reportAddedSuccessfully"),this.translation.t("success"))}loadPreviousReports(){let o=document.getElementById("previous-reports-files");if(o){if(this.previousReports.length===0){o.innerHTML='<p class="text-center text-muted py-4">\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0642\u0627\u0631\u064A\u0631 \u0633\u0627\u0628\u0642\u0629</p>';return}o.innerHTML=this.previousReports.map(t=>`
      <div class="col-md-4">
        <div class="card file-card-with-actions">
          <div class="file-card-header">
            <i class="fas fa-file-pdf file-icon"></i>
            <span>\u062A\u0642\u0631\u064A\u0631 ${t.year}</span>
          </div>
          <div class="file-actions mt-3">
            <button class="btn-action btn-view" onclick="window.dataService.viewFile('${t.fileName}')" title="\u0639\u0631\u0636">
              <i class="fas fa-eye"></i>
            </button>
            <button class="btn-action btn-download" onclick="window.dataService.downloadFile('${t.fileName}')" title="\u062A\u062D\u0645\u064A\u0644">
              <i class="fas fa-download"></i>
            </button>
            <button class="btn-action btn-delete" onclick="window.governanceComponent.deletePreviousReport('${t.year}')" title="\u062D\u0630\u0641">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `).join("")}}async deletePreviousReport(o){await this.dialogService.confirm(this.translation.t("confirmDeleteReport")+" "+o+"\u061F",this.translation.t("confirmDelete"),this.translation.t("yes"),this.translation.t("cancel"))&&(this.previousReports=this.previousReports.filter(e=>e.year!==o),localStorage.setItem("previousReports",JSON.stringify(this.previousReports)),this.loadPreviousReports(),await this.dialogService.success(this.translation.t("reportDeletedSuccessfully"),this.translation.t("success")))}static \u0275fac=function(t){return new(t||f)(E(N),E(H),E(j))};static \u0275cmp=M({type:f,selectors:[["app-governance"]],decls:172,vars:38,consts:[[1,"page-container"],[2,"color","var(--primary-blue)","font-weight","bold","margin-bottom","25px"],[1,"fas","fa-shield-alt","me-2"],[1,"governance-submenu"],[1,"submenu-item",3,"click"],[1,"submenu-item-header"],[1,"submenu-icon","blue"],[1,"fas","fa-sitemap"],["id","structure-icon",1,"fas","fa-chevron-down","submenu-arrow"],[1,"submenu-icon","green"],[1,"fas","fa-book"],["id","policies-icon",1,"fas","fa-chevron-down","submenu-arrow"],[1,"submenu-icon","purple"],[1,"fas","fa-chart-line"],["id","reports-icon",1,"fas","fa-chevron-down","submenu-arrow"],[1,"submenu-icon","orange"],[1,"fas","fa-table"],["id","matrix-icon",1,"fas","fa-chevron-down","submenu-arrow"],[1,"governance-content"],["id","structure-content",1,"section-content"],[1,"content-card"],[2,"color","var(--primary-blue)","margin-bottom","1.5rem","font-weight","700"],[1,"fas","fa-sitemap","me-2"],["id","structure-file-container"],[1,"no-file-box",2,"text-align","center","padding","2rem","color","var(--text-secondary)"],[1,"fas","fa-file-pdf",2,"font-size","3rem","margin-bottom","1rem","opacity","0.5"],[1,"btn-action","btn-upload",3,"click"],[1,"fas","fa-upload","me-2"],["id","policies-content",1,"section-content"],[2,"color","var(--success)","margin-bottom","1.5rem","font-weight","700"],[1,"fas","fa-book","me-2"],[1,"row","g-4"],[1,"col-md-4"],[1,"policy-card",3,"click"],[1,"policy-card-icon","blue"],[1,"fas","fa-building"],[1,"policy-count"],[1,"policy-card-icon","green"],[1,"fas","fa-layer-group"],[1,"policy-card-icon","purple"],[1,"fas","fa-file-contract"],["id","reports-content",1,"section-content"],[2,"color","var(--accent-purple)","margin-bottom","1.5rem","font-weight","700"],[1,"fas","fa-chart-line","me-2"],[1,"report-box"],[1,"report-header"],[1,"fas","fa-calendar-check"],["id","current-report-container"],[2,"display","flex","justify-content","flex-end","margin-bottom","0.5rem"],[1,"btn-action","btn-upload",2,"padding","0.2rem 0.5rem","font-size","0.7rem","min-width","auto","max-width","80px","height","24px","line-height","1.2",3,"click"],[1,"fas","fa-plus",2,"font-size","0.65rem"],[2,"margin-right","0.2rem"],["id","previous-reports-files",1,"row","g-4"],["id","matrix-content",1,"section-content"],[2,"color","var(--warning)","margin-bottom","1.5rem","font-weight","700"],[1,"fas","fa-table","me-2"],["id","matrix-files"],[1,"fas","fa-plus","me-2"],["id","addPreviousReportModal","tabindex","-1","aria-hidden","true",1,"modal","fade"],[1,"modal-dialog"],[1,"modal-content"],[1,"modal-header"],[1,"modal-title"],["type","button","data-bs-dismiss","modal","aria-label","Close",1,"btn-close"],[1,"modal-body"],["id","addPreviousReportForm"],[1,"mb-3"],["for","reportYear",1,"form-label"],[1,"text-danger"],["type","number","id","reportYear","min","2000","max","2099","required","","placeholder","\u0645\u062B\u0627\u0644: 2023",1,"form-control"],["for","reportFile",1,"form-label"],["type","file","id","reportFile","accept",".pdf,.doc,.docx","required","",1,"form-control"],[1,"form-text","text-muted"],[1,"modal-footer"],["type","button","data-bs-dismiss","modal",1,"btn","btn-secondary"],["type","button",1,"btn","btn-primary",3,"click"],["id","policiesModal","tabindex","-1","aria-hidden","true",1,"modal","fade"],[1,"modal-dialog","modal-lg","modal-dialog-scrollable"],["id","policiesModalTitle",1,"modal-title"],["id","policiesModalFiles"],["type","button","id","policiesModalUploadBtn",1,"btn","btn-primary",3,"click"],["id","committeePoliciesModal","tabindex","-1","aria-hidden","true",1,"modal","fade"],[1,"modal-dialog","modal-xl","modal-dialog-scrollable"],["id","committeePoliciesCards",1,"row","g-4"],[1,"col-md-6"],[1,"committee-policy-card"],[1,"committee-policy-card-header",3,"click"],[1,"committee-policy-icon",3,"ngClass"],[1,"fas",3,"id"],[1,"committee-policy-files",3,"id"],[1,"row","g-4","mt-3"],[1,"col-12"],[1,"text-center","py-4",2,"color","var(--text-secondary)"],[1,"fas","fa-file-pdf",2,"font-size","2rem","margin-bottom","0.5rem","opacity","0.5"],[2,"margin-bottom","1rem"],[1,"d-flex","gap-2","justify-content-center"],["title","\u0631\u0641\u0639 \u0633\u064A\u0627\u0633\u0629",1,"btn-action","btn-upload","btn-sm",3,"click"],["title","\u0631\u0641\u0639 \u0644\u0627\u0626\u062D\u0629 \u0639\u0645\u0644",1,"btn-action","btn-upload","btn-sm"],["title","\u0631\u0641\u0639 \u0644\u0627\u0626\u062D\u0629 \u0639\u0645\u0644",1,"btn-action","btn-upload","btn-sm",3,"click"],[3,"ngClass"],[1,"col-12","mt-3"],[1,"d-flex","gap-2"],[1,"card","file-card-with-actions"],[1,"file-card-header"],[1,"fas","fa-file-pdf","file-icon"],[1,"file-card-meta",2,"font-size","0.85rem","color","var(--text-secondary)","margin-top","0.5rem"],[1,"file-actions","mt-3"],["title","\u0639\u0631\u0636",1,"btn-action","btn-view","btn-sm",3,"click"],[1,"fas","fa-eye"],["title","\u062A\u062D\u0645\u064A\u0644",1,"btn-action","btn-download","btn-sm",3,"click"],[1,"fas","fa-download"],["title","\u0631\u0641\u0639 \u0628\u062F\u064A\u0644",1,"btn-action","btn-upload","btn-sm",3,"click"],[1,"fas","fa-upload"],["title","\u062D\u0630\u0641",1,"btn-action","btn-delete","btn-sm",3,"click"],[1,"fas","fa-trash"]],template:function(t,e){t&1&&(n(0,"div",0)(1,"h2",1),c(2,"i",2),s(3),a(),n(4,"div",3)(5,"div",4),p("click",function(){return e.toggleSection("structure")}),n(6,"div",5)(7,"div",6),c(8,"i",7),a(),n(9,"span"),s(10),a(),c(11,"i",8),a()(),n(12,"div",4),p("click",function(){return e.toggleSection("policies")}),n(13,"div",5)(14,"div",9),c(15,"i",10),a(),n(16,"span"),s(17),a(),c(18,"i",11),a()(),n(19,"div",4),p("click",function(){return e.toggleSection("reports")}),n(20,"div",5)(21,"div",12),c(22,"i",13),a(),n(23,"span"),s(24),a(),c(25,"i",14),a()(),n(26,"div",4),p("click",function(){return e.toggleSection("matrix")}),n(27,"div",5)(28,"div",15),c(29,"i",16),a(),n(30,"span"),s(31),a(),c(32,"i",17),a()()(),n(33,"div",18)(34,"div",19)(35,"div",20)(36,"h3",21),c(37,"i",22),s(38),a(),n(39,"div",23)(40,"div",24),c(41,"i",25),n(42,"p"),s(43,"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0644\u0641 \u0645\u0631\u0641\u0642"),a(),n(44,"button",26),p("click",function(){return e.dataService.uploadFile("structure")}),c(45,"i",27),s(46," \u0631\u0641\u0639 \u0645\u0644\u0641 "),a()()()()(),n(47,"div",28)(48,"div",20)(49,"h3",29),c(50,"i",30),s(51),a(),n(52,"div",31)(53,"div",32)(54,"div",33),p("click",function(){return e.openPoliciesModal("board")}),n(55,"div",34),c(56,"i",35),a(),n(57,"h4"),s(58),a(),n(59,"p",36),s(60),a()()(),n(61,"div",32)(62,"div",33),p("click",function(){return e.openPoliciesModal("committee")}),n(63,"div",37),c(64,"i",38),a(),n(65,"h4"),s(66),a(),n(67,"p",36),s(68,"1 \u0645\u0644\u0641"),a()()(),n(69,"div",32)(70,"div",33),p("click",function(){return e.openPoliciesModal("internal")}),n(71,"div",39),c(72,"i",40),a(),n(73,"h4"),s(74),a(),n(75,"p",36),s(76),a()()()()()(),n(77,"div",41)(78,"div",20)(79,"h3",42),c(80,"i",43),s(81),a(),n(82,"div",44)(83,"div",45),c(84,"i",46),n(85,"h5"),s(86,"\u0662\u0660\u0662\u0664"),a()(),n(87,"div",47)(88,"div",24),c(89,"i",25),n(90,"p"),s(91,"\u0644\u0627 \u064A\u0648\u062C\u062F \u062A\u0642\u0631\u064A\u0631 \u0644\u0644\u0639\u0627\u0645 \u0627\u0644\u062D\u0627\u0644\u064A"),a(),n(92,"button",26),p("click",function(){return e.dataService.uploadFile("current-report")}),c(93,"i",27),s(94," \u0631\u0641\u0639 \u062A\u0642\u0631\u064A\u0631 "),a()()()(),n(95,"div",44)(96,"div",48)(97,"button",49),p("click",function(){return e.openAddPreviousReportModal()}),c(98,"i",50),n(99,"span",51),s(100,"\u0625\u0636\u0627\u0641\u0629"),a()()(),c(101,"div",52),a()()(),n(102,"div",53)(103,"div",20)(104,"h3",54),c(105,"i",55),s(106),a(),n(107,"div",56)(108,"div",24),c(109,"i",25),n(110,"p"),s(111,"\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0644\u0641\u0627\u062A \u0645\u0631\u0641\u0648\u0639\u0629"),a()()(),n(112,"button",26),p("click",function(){return e.dataService.uploadFileToList("matrix-files","matrix")}),c(113,"i",57),s(114," \u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0641 \u062C\u062F\u064A\u062F "),a()()()()(),n(115,"div",58)(116,"div",59)(117,"div",60)(118,"div",61)(119,"h5",62),s(120,"\u0625\u0636\u0627\u0641\u0629 \u062A\u0642\u0631\u064A\u0631 \u0633\u0627\u0628\u0642"),a(),c(121,"button",63),a(),n(122,"div",64)(123,"form",65)(124,"div",66)(125,"label",67),s(126,"\u0633\u0646\u0629 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 "),n(127,"span",68),s(128,"*"),a()(),c(129,"input",69),a(),n(130,"div",66)(131,"label",70),s(132,"\u0645\u0644\u0641 \u0627\u0644\u062A\u0642\u0631\u064A\u0631 "),n(133,"span",68),s(134,"*"),a()(),c(135,"input",71),n(136,"small",72),s(137,"\u0627\u0644\u0635\u064A\u063A \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629: PDF, DOC, DOCX"),a()()()(),n(138,"div",73)(139,"button",74),s(140,"\u0625\u0644\u063A\u0627\u0621"),a(),n(141,"button",75),p("click",function(){return e.submitPreviousReport()}),s(142,"\u0625\u0636\u0627\u0641\u0629"),a()()()()(),n(143,"div",76)(144,"div",77)(145,"div",60)(146,"div",61)(147,"h5",78),s(148,"\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u062C\u0644\u0633"),a(),c(149,"button",63),a(),n(150,"div",64),c(151,"div",79),a(),n(152,"div",73)(153,"button",74),s(154,"\u0625\u063A\u0644\u0627\u0642"),a(),n(155,"button",80),p("click",function(){return e.uploadPolicyFile()}),c(156,"i",57),s(157," \u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0641 \u062C\u062F\u064A\u062F "),a()()()()(),n(158,"div",81)(159,"div",82)(160,"div",60)(161,"div",61)(162,"h5",62),s(163,"\u0633\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0644\u062C\u0627\u0646"),a(),c(164,"button",63),a(),n(165,"div",64)(166,"div",83),I(167,ee,12,14,"div",84,q),a()(),n(169,"div",73)(170,"button",74),s(171,"\u0625\u063A\u0644\u0627\u0642"),a()()()()()),t&2&&(r(3),y(" ",e.translation.t("governance")," "),r(7),g(e.translation.t("organizationalStructure")),r(),h("fa-chevron-up",e.activeSection==="structure")("fa-chevron-down",e.activeSection!=="structure"),r(6),g(e.translation.t("policiesRegulations")),r(),h("fa-chevron-up",e.activeSection==="policies")("fa-chevron-down",e.activeSection!=="policies"),r(6),g(e.translation.t("boardReport")),r(),h("fa-chevron-up",e.activeSection==="reports")("fa-chevron-down",e.activeSection!=="reports"),r(6),g(e.translation.t("permissionsMatrix")),r(),h("fa-chevron-up",e.activeSection==="matrix")("fa-chevron-down",e.activeSection!=="matrix"),r(2),h("show",e.activeSection==="structure"),r(4),y(" ",e.translation.t("organizationalStructure")," "),r(9),h("show",e.activeSection==="policies"),r(4),y(" ",e.translation.t("policiesRegulations")," "),r(7),g(e.translation.t("boardPolicies")),r(2),y("",e.policiesData.board.files.length," \u0645\u0644\u0641\u0627\u062A"),r(6),g(e.translation.t("committeePolicies")),r(8),g(e.translation.t("internalPolicies")),r(2),y("",e.policiesData.internal.files.length," \u0645\u0644\u0641\u0627\u062A"),r(),h("show",e.activeSection==="reports"),r(4),y(" ",e.translation.t("boardReport")," "),r(21),h("show",e.activeSection==="matrix"),r(4),y(" ",e.translation.t("permissionsMatrix")," "),r(61),$(e.getCommitteePoliciesList()))},dependencies:[B,R,O,z,V,L],encapsulation:2})};export{J as GovernanceComponent};
