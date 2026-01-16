(function () {
  const target = document.getElementById("gantt-target");
  if (!target) return;

  const addDays = (d, n) => {
    const x = new Date(d.getTime());
    x.setDate(x.getDate() + n);
    return x;
  };

  const fmt = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const today = new Date();
  const anchor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dow = (anchor.getDay() + 6) % 7; // Monday=0
  anchor.setDate(anchor.getDate() - dow);

  const tasks = [
    { name: "Kickoff & scope",           start: fmt(addDays(anchor, 0)),  end: fmt(addDays(anchor, 4)),  progress: 100,
      custom: { info: "Define objectives, constraints, target lenders, and execution plan." } },
    { name: "Data room & materials",     start: fmt(addDays(anchor, 2)),  end: fmt(addDays(anchor, 14)), progress: 60,
      custom: { info: "Information memo, model pack, lender Q&A pack, covenant/cash bridge." } },
    { name: "Lender shortlist",          start: fmt(addDays(anchor, 7)),  end: fmt(addDays(anchor, 16)), progress: 50,
      custom: { info: "Select best-fit lenders (banks / private credit / asset managers)." } },
    { name: "Outreach & first feedback", start: fmt(addDays(anchor, 14)), end: fmt(addDays(anchor, 35)), progress: 35,
      custom: { info: "Run process, collect IOIs, shape structure and security package." } },
    { name: "Term sheets & negotiation", start: fmt(addDays(anchor, 28)), end: fmt(addDays(anchor, 56)), progress: 20,
      custom: { info: "Negotiate pricing, covenants, fees, call protection, documentation scope." } },
    { name: "Diligence & documentation", start: fmt(addDays(anchor, 45)), end: fmt(addDays(anchor, 77)), progress: 10,
      custom: { info: "Confirmatory diligence, legal drafting, conditions precedent, closing prep." } },
    { name: "Closing",                  start: fmt(addDays(anchor, 70)), end: fmt(addDays(anchor, 84)), progress: 0,
      custom: { info: "Final docs, signatures, funding, post-close mechanics." } },
  ];

  // Requires frappe-gantt loaded globally
  // eslint-disable-next-line no-undef
  const gantt = new Gantt("#gantt-target", tasks, {
    view_mode: "Week",
    date_format: "YYYY-MM-DD",
    popup_trigger: "hover",
    custom_popup_html: (task) => {
      const title = task.name || "";
      const info = (task.custom && task.custom.info) ? task.custom.info : "";
      return `
        <div class="details-container">
          <div class="title">${title}</div>
          <div class="subtitle">${info}</div>
        </div>
      `;
    }
  });

  window.__foamGantt = gantt;
})();
