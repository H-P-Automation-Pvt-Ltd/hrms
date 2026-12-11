// Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.ui.form.on("ESS Post", {
	refresh(frm) {
		if (frm.is_new()) return;

		frm.add_custom_button(__("Preview"), () => show_preview(frm));

		if (!frm.doc.publish) {
			frm.add_custom_button(__("Publish"), () => {
				frm.set_value("publish", 1);
				frm.save();
			}).addClass("btn-primary");
		}
	},
});

function show_preview(frm) {
	const esc = frappe.utils.escape_html;
	const attachments = (frm.doc.ess_post_attachment || [])
		.map((a) => {
			const url = esc(a.post_attach || "");
			if (a.type_of_attchment === "Video")
				return `<video src="${url}" controls style="width:100%;margin-top:8px"></video>`;
			if (a.type_of_attchment === "Document")
				return `<a href="${url}" target="_blank">${esc(decodeURIComponent(url.split("/").pop()))}</a><br>`;
			return `<img src="${url}" style="width:100%;margin-top:8px;border-radius:4px">`;
		})
		.join("");

	const options =
		frm.doc.post_type === "Poll"
			? `<ul>${(frm.doc.ess_post_poll_options || [])
					.map((o) => `<li>${esc(o.option || "")}</li>`)
					.join("")}</ul>`
			: "";

	const d = new frappe.ui.Dialog({
		title: __("Preview") + (frm.doc.publish ? "" : ` (${__("Draft")})`),
		fields: [
			{
				fieldtype: "HTML",
				options: `<div style="max-width:420px;margin:auto">
					<b>${esc(frm.doc.full_name || frm.doc.user || "")}</b>
					<div>${frm.doc.post_content || ""}</div>${options}${attachments}</div>`,
			},
		],
	});
	d.show();
}
