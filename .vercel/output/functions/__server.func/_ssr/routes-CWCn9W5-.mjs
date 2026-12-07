import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as LayoutDashboard, c as Check, i as Phone, l as ArrowRight, n as ShieldCheck, o as Globe, r as Sheet, s as Database, u as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CWCn9W5-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SLIDES = 12;
function Deck() {
	const [i, setI] = (0, import_react.useState)(0);
	const [notes, setNotes] = (0, import_react.useState)(false);
	const go = (0, import_react.useCallback)((n) => {
		setI(Math.max(0, Math.min(11, n)));
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
				e.preventDefault();
				go(i + 1);
			} else if (e.key === "ArrowLeft" || e.key === "PageUp") {
				e.preventDefault();
				go(i - 1);
			} else if (e.key === "Home") go(0);
			else if (e.key === "End") go(11);
			else if (e.key === "n" || e.key === "N") setNotes((v) => !v);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [go, i]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-8 place-items-center rounded-lg bg-brand-deep font-display text-xs font-extrabold text-ink",
						children: "4U"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-bold",
							children: "4U Education"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: "Owner meeting · Data digitization"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setNotes((v) => !v),
						className: "rounded-lg border border-line px-3 py-2 text-xs font-medium text-muted hover:text-ink",
						children: notes ? "Hide notes" : "Speaker notes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums text-xs text-muted",
						children: [
							i + 1,
							" / ",
							SLIDES
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "relative min-h-0 flex-1 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex min-h-full max-w-5xl flex-col justify-center px-5 py-8 sm:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slide, { index: i }), notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-3xl border-t border-line pt-4 text-sm leading-relaxed text-muted",
						children: SPEAKER[i]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(i - 1),
						disabled: i === 0,
						className: "inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium disabled:opacity-40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden items-center gap-1.5 sm:flex",
						"aria-hidden": true,
						children: Array.from({ length: SLIDES }, (_, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => go(n),
							className: `h-1.5 rounded-full transition-[width] ${n === i ? "w-6 bg-brand" : "w-1.5 bg-line"}`,
							"aria-label": `Go to slide ${n + 1}`
						}, n))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(i + 1),
						disabled: i === 11,
						className: "inline-flex items-center gap-1.5 rounded-lg bg-brand-deep px-3 py-2 text-sm font-semibold text-ink disabled:opacity-40",
						children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
					})
				]
			})
		]
	});
}
function Kicker({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand",
		children
	});
}
function Slide({ index }) {
	switch (index) {
		case 0: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Owner meeting" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl",
				children: "From scattered sheets to one operating system."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-2xl text-lg leading-relaxed text-muted",
				children: "How 4U Education organizes student and lead data, then turns the website + CRM prototype into a daily tool for counselors and owners."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-wrap gap-3 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-line px-3 py-1",
						children: "Dhaka & Kuala Lumpur"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-line px-3 py-1",
						children: "25–35 minutes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-line px-3 py-1",
						children: "Decision, not a demo tour"
					})
				]
			})
		] });
		case 1: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Why we are here" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "The data already exists. It just does not live in one place."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-3 sm:grid-cols-2",
				children: [
					"May intake, September intake, Facebook, WhatsApp, Event, Zisan, UK/Europe — each tab is its own world.",
					"Column names change. Stages are written differently. Phones appear in five formats.",
					"Follow-ups sit in a cell. When a counselor is busy, the date is missed.",
					"Website inquiries still land on WhatsApp. Nothing lands in a shared pipeline."
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-card border border-line bg-card p-4 text-sm leading-relaxed text-ink",
					children: t
				}, t))
			})
		] });
		case 2: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Cost of staying on sheets" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "What breaks today"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[32rem] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs uppercase tracking-wide text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Problem"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "What happens"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 font-medium",
									children: "Impact"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "text-ink",
						children: [
							[
								"Many tabs",
								"No single view of every lead",
								"Owners cannot see the real pipeline"
							],
							[
								"Messy phones",
								"880…, +60…, spaces, Bangla digits",
								"Duplicates and failed WhatsApp"
							],
							[
								"Loose stages",
								"Enrolled / Applied / NEW mixed",
								"Conversion numbers are not trusted"
							],
							[
								"Remarks only",
								"No call or WhatsApp history",
								"Context is lost when staff change"
							],
							[
								"Manual dates",
								"Follow-up lives in a cell",
								"Students drop without a chase"
							]
						].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "border-b border-line/80",
							children: row.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 align-top",
								children: c
							}, c))
						}, row[0]))
					})]
				})
			})
		] });
		case 3: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "The rule" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "max-w-3xl font-display text-3xl font-bold sm:text-5xl",
				children: "One person. One lead. Phone is the key."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "size-5 text-brand" }),
						title: "One record",
						children: "Every student and inquiry becomes a single lead, no matter which sheet or counselor first typed it."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-5 text-brand" }),
						title: "Normalized phone",
						children: "Numbers are cleaned to a standard form. The same phone updates the existing lead instead of creating a twin."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-brand" }),
						title: "Nothing discarded",
						children: "Passport, EMGS, fees, arrival, scholarship and odd columns stay attached. We do not flatten the history away."
					})
				]
			})
		] });
		case 4: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Standard fields" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "What every lead always has"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					"Full name",
					"Phone",
					"Email",
					"Country & city",
					"Level & program",
					"University / campus",
					"Source & campaign",
					"Stage",
					"Assigned counselor",
					"Next follow-up",
					"Notes",
					"Created date"
				].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2.5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 shrink-0 text-ok" }), f]
				}, f))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-sm text-muted",
				children: "Extra sheet columns — passport, English, EMGS %, fees paid (RM), arrival, discount, intake, agent, last education — stay on the same record."
			})
		] });
		case 5: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Pipeline" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "One stage list, used by everyone"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 flex flex-wrap gap-2",
				children: [
					"NEW",
					"CONTACTED",
					"COUNSELING",
					"APPLIED",
					"OFFER",
					"VISA",
					"ENROLLED",
					"LOST"
				].map((s, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full border border-line bg-card-2 px-3 py-1.5 font-display text-xs font-bold tracking-wide",
						children: [
							n + 1,
							". ",
							s
						]
					})
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-card p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Map old words once"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "Enrolled → ENROLLED. Applied → APPLIED. “In Malaysia” and “Arrived” stay as arrival status, not as a stage name."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-card p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Every action is logged"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: "Calls, WhatsApp, notes and stage changes record who, when, and what was said. Remarks stop being the only memory."
					})]
				})]
			})
		] });
		case 6: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Migration" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "Three phases. Sheets stay until the switch is safe."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-4",
				children: [
					[
						"1 · Clean",
						"1–2 weeks",
						"Export every tab. Write one column map. Normalize phones. Deduplicate. Map stages and sources. Keep the original file as a backup."
					],
					[
						"2 · Import",
						"Then switch work",
						"May and September students come in as enrolled history. Open Facebook, WhatsApp, Event and Zisan rows become the live pipeline. Counselors work only in the CRM."
					],
					[
						"3 · Optional sync",
						"Until sheets retire",
						"If a sheet must stay for a while, new rows can flow in on a schedule or the moment a row is added. The goal is to stop opening new tabs."
					]
				].map(([title, time, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-1 rounded-card border border-line bg-card p-4 sm:grid-cols-[10rem_1fr] sm:gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display font-bold",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-brand",
						children: time
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: body
					})]
				}, title))
			})
		] });
		case 7: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "The system" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "Two surfaces, one database"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "size-5 text-brand" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-xl font-bold",
							children: "Public website"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Eligibility check: GPA and IELTS against partner universities." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "University finder, programs, visa guides." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Apply form creates a lead. No more “it was only on WhatsApp.”" })
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "size-5 text-brand" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-xl font-bold",
							children: "Owner & counselor CRM"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "KPIs, conversion, overdue follow-ups." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lead list, assign counselor, Kanban stages." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lead file: notes, timeline, scholarship and EMGS fields." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Owner vs counselor access. Sheet import if we still need it." })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 flex items-start gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, { className: "mt-0.5 size-4 shrink-0 text-warn" }), "The interactive prototype already shows this flow. It is a design we can walk, not the production system yet."]
			})
		] });
		case 8: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "From prototype to daily use" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "Yes — the HTML becomes a real system."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-muted",
				children: "The file already fixes the data model, the screens, and the architecture. Production replaces mock data with a real database and logins."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[28rem] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs uppercase tracking-wide text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Step"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "Rough time"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
						["Lock the column map to our real headers", "2–3 days"],
						["Backend, database, roles", "2–3 weeks"],
						["Sheet import, then stop creating new tabs", "about 1 week"],
						["Deploy, train counselors, migrate history", "about 1 week"]
					].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-3 pr-4",
							children: r[0]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-3 text-brand",
							children: r[1]
						})]
					}, r[0])) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm font-medium",
				children: "Solid first version: about 6–8 weeks if CRM comes first and the public site stays simple."
			})
		] });
		case 9: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Ask today" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "Five decisions"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-3",
				children: [
					"Approve the data model: one lead, phone as the unique key, fixed stages.",
					"Approve a one-time cleanup of current sheets. No new tabs after the cutover.",
					"Approve building the real system from the prototype — CRM first if we must sequence it.",
					"Name who owns data quality. Counselors work in the CRM, not in private sheets.",
					"Agree the timeline and what “version one” must include before go-live."
				].map((t, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 rounded-card border border-line bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg font-extrabold text-brand",
						children: n + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed sm:text-base",
						children: t
					})]
				}, t))
			})
		] });
		case 10: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Talking close" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "max-w-3xl font-display text-2xl font-bold leading-snug sm:text-4xl",
				children: "“This is not a fancy website. It is how we stop losing leads, give counselors a daily list, and give ownership a pipeline they can trust.”"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 max-w-2xl text-muted",
				children: "The prototype proves the shape. The decision today is whether it becomes the operating system of 4U Education."
			})
		] });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Leave-behind" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-bold sm:text-4xl",
				children: "One page to keep"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-8 divide-y divide-line rounded-card border border-line bg-card",
				children: [
					["Problem", "Multiple inconsistent sheets."],
					["Solution", "One CRM and a public site that writes into it."],
					["Data rules", "Phone unique. Fixed stages. Activity log. Extra fields kept."],
					["Migration", "Clean, import, then switch the daily habit."],
					["Time", "Prototype is ready. A usable v1 is about 6–8 weeks."],
					["Ask", "Approve the model and the go-ahead to build."]
				].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs font-semibold uppercase tracking-wide text-brand",
						children: k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-sm sm:text-base",
						children: v
					})]
				}, k))
			})
		] });
	}
}
function Card({ icon, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-card p-4",
		children: [
			icon,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-display text-lg font-bold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children
			})
		]
	});
}
var SPEAKER = [
	"Open by naming the meeting length and that you want a decision, not a feature tour.",
	"Walk the real tabs: May, September, Facebook, WhatsApp, Event, Zisan, UK/Europe. Say counselors update different places.",
	"Pause on phones and follow-ups. That is where enrollments leak.",
	"State the rule slowly: one person, one lead, phone is the match key. Nothing important is thrown away.",
	"These twelve fields are non-negotiable. Everything else rides along as extra data.",
	"Show the stage list. Agree we will not invent new status words in cells.",
	"Reassure them sheets are not deleted on day one. Backup first, then import, then change the habit.",
	"Point at the prototype if you have it open: website writes a lead; CRM is where counselors live.",
	"Answer the question directly: yes, the HTML can become the real system. Give the 6–8 week range, not a fake date.",
	"Read the five asks and wait. Do not fill the silence.",
	"Use this sentence, then stop.",
	"Offer to leave this last slide up while they discuss."
];
var SplitComponent = Deck;
//#endregion
export { SplitComponent as component };
