"use strict";
(() => {
  const menu = document.querySelector(".menu");
  const nav = document.querySelector("#nav") || document.querySelector("header nav");
  function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  if (menu && nav) {
    menu.setAttribute("aria-label", "Toggle main navigation");
    menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menu.focus();
      }
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  // Use real, verified invite URLs only after the relevant groups are active.
  const communityLinks = window.HERSHE_WHATSAPP_LINKS || {};
  document.querySelectorAll("[data-community]").forEach((placeholder) => {
    const url = communityLinks[placeholder.dataset.community];
    if (typeof url !== "string" || !/^https:\/\/(?:chat\.whatsapp\.com\/|www\.whatsapp\.com\/channel\/|whatsapp\.com\/channel\/)/i.test(url)) return;
    const link = document.createElement("a");
    link.href = url;
    link.className = "button";
    link.textContent = "Open WhatsApp";
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    placeholder.replaceWith(link);
  });

  document.querySelectorAll("form[data-kind]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const kind = form.dataset.kind === "newsletter" ? "newsletter" : "feedback";
      const data = [...new FormData(form).entries()]
        .filter(([, value]) => typeof value === "string")
        .map(([key, value]) => key + ": " + value)
        .join("\n");
      const blob = new Blob(["HerShe " + kind + " draft\nSaved on your device — NOT submitted to HerShe.\n\n" + data], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "hershe-" + kind + "-draft.txt";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const status = form.querySelector("output");
      if (status) {
        status.setAttribute("role", "status");
        status.textContent = "Draft saved to your device. Nothing was sent to HerShe.";
      }
      form.reset();
    });
  });
})();

/* Visual health education enhancement; works across all existing HTML routes. */
(() => {
 const artSlugs = new Set(["periods","pcos","fertility","pregnancy","postpartum","menopause","mental-health","nutrition","fitness","skin-hair","endometriosis","thyroid","breast-health","sexual-health","sleep","bone-health","preventive-care","healthy-ageing"]);
 const page = location.pathname.split("/").pop().replace(".html","");
 const topicData = {"periods":["Menstrual health","Notice your cycle patterns","Cycles differ between people; a calendar can help document changes.","Severe pain or unusual bleeding deserves medical attention.","Take your questions to a qualified clinician."],"pcos":["PCOS & PCOD","More than a period problem","PCOS can involve cycle, skin, hair and metabolic changes.","No photograph or single symptom confirms PCOS.","A clinician can review history and discuss appropriate evaluation."],"fertility":["Fertility","More than a calendar","Fertility has many influences beyond cycle dates.","App predictions cannot confirm ovulation or prevent pregnancy.","Talk with a clinician about individual questions."],"pregnancy":["Pregnancy","Every experience is different","Regular antenatal care supports informed choices.","Discuss changes or worrying symptoms promptly.","Get emergency help for urgent symptoms."],"postpartum":["Postpartum","Mothers need support too","Recovery may involve physical and emotional changes.","Rest and asking for support are part of caring for yourself.","Seek care for concerning symptoms or persistent low mood."],"menopause":["Menopause","A new chapter","Hormonal transitions may affect cycles, sleep and wellbeing.","Experiences vary and support is available.","Discuss disruptive symptoms or unexpected bleeding with a clinician."],"mental-health":["Mental wellbeing","Your feelings matter","Emotional wellbeing belongs in every health journey.","Persistent distress deserves attention, not judgment.","Seek qualified or urgent help when appropriate."],"nutrition":["Nutrition","Food without judgment","Needs vary with health, access and life stage.","No single diet works for everyone.","Ask a qualified professional for individual medical nutrition needs."],"fitness":["Movement & fitness","Move in your own way","Activity can support strength and wellbeing.","Adapt routines to your health and abilities.","Check restrictions with a professional when relevant."],"skin-hair":["Skin & hair","Beyond the mirror","Skin and hair changes can have many different causes.","A photo cannot measure hormones or diagnose PCOS.","Discuss ongoing concerns with a clinician."],"endometriosis":["Endometriosis","Pain deserves to be heard","Persistent pelvic pain can affect daily life.","Pain should not be dismissed.","Ask a clinician about assessment and available care."],"thyroid":["Thyroid health","Small gland, wide effects","Thyroid conditions may affect energy and menstrual health.","Symptoms overlap with many other conditions.","Clinical evaluation can help clarify concerns."],"breast-health":["Breast health","Awareness without fear","Know what is normal for your body.","New changes deserve a thoughtful assessment.","Follow professional guidance for appropriate screening."],"sexual-health":["Sexual health","Your body, your choices","Consent, safety and information are fundamental.","Questions deserve privacy and respect.","Seek confidential professional help for pain or infection concerns."],"sleep":["Sleep & rest","Rest is part of health","Sleep needs and patterns may change with life stages.","Ongoing difficulties can affect wellbeing.","Discuss persistent sleep problems with a professional."],"bone-health":["Bone health","Strength through life","Bone and muscle health matter at every age.","Risk factors and needs are individual.","Discuss prevention and screening when appropriate."],"preventive-care":["Preventive care","Questions matter","Screening depends on age, history and risk.","The right care varies from person to person.","Build a prevention plan with a qualified clinician."],"healthy-ageing":["Healthy ageing","Every chapter counts","Healthy ageing includes dignity, connection and wellbeing.","Needs can evolve throughout life.","Keep regular care and support conversations going."]};
 document.querySelectorAll(".cards article").forEach(card=>{
   const href=card.querySelector("a[href$='.html']")?.getAttribute("href")||"";
   const slug=href.replace(".html","");
   if(!artSlugs.has(slug) || card.querySelector(".hs-art-thumb"))return;
   const img=document.createElement("img");img.className="hs-art-thumb";img.src="assets/illustrations/"+slug+".svg";img.alt="Illustration about "+topicData[slug][0];img.loading="lazy";img.decoding="async";card.prepend(img);
 });
 if(topicData[page] && !document.querySelector(".hs-atglance")){
   const t=topicData[page], main=document.querySelector("main");
   const last=[...main.querySelectorAll("section")].find(s=>s.textContent.includes("Continue your journey"));
   const section=document.createElement("section");section.className="wrap section hs-atglance";
   const labels=["01 · UNDERSTAND","02 · NOTICE","03 · NEXT STEP"];
   section.innerHTML='<div class="hs-split"><div><span class="eyebrow">MADE SIMPLE</span><h2>'+t[2]+'</h2><p class="lead">A gentle introduction to '+t[0].toLowerCase()+' and questions worth exploring.</p></div><img src="assets/illustrations/'+page+'.svg" alt="Illustration about '+t[0]+'" loading="lazy"></div><div class="hs-points">'+t.slice(3).map((txt,i)=>'<article><span>'+labels[i]+'</span><h3>'+["What to know","What matters","Where to go"][i]+'</h3><p>'+txt+'</p></article>').join("")+'</div><p class="hs-education-note"><strong>Educational content:</strong> Not a medical diagnosis or treatment recommendation. Medical review pending; seek qualified care for concerns.</p>';
   (last||main.lastElementChild).before(section);
 }
})();

/* Consistent clear navigation across HerShe pages; original logo remains untouched. */
(() => { const nav=document.querySelector("header nav"); if(!nav)return; const page=location.pathname.split("/").pop()||"index.html";const items=[["Home","index.html"],["Health Topics","health.html"],["Community","community.html"],["Our App","app.html"],["About","about.html"]];nav.innerHTML=items.map(([n,u])=>'<a href="'+u+'"'+(page===u?' aria-current="page"':'')+'>'+n+'</a>').join("")+'<a class="button" href="health.html">Explore Health ↗</a>';})();

/* Accessible motion controls for the homepage illustration. */
(() => {
  const hero=document.getElementById("hershe-animated-hero");
  if(!hero)return;
  const button=hero.querySelector(".rev-motion-control");
  if(!button)return;
  button.addEventListener("click",()=>{
    const paused=hero.classList.toggle("is-paused");
    button.setAttribute("aria-pressed",String(paused));
    button.setAttribute("aria-label",paused?"Play hero animation":"Pause hero animation");
    button.innerHTML=paused?'▶ <span>Play</span>':'Ⅱ <span>Pause</span>';
  });
})();
