"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Video = {
  id: string;
  title: string;
  views: string;
  viewsRaw: number;
  published: string;
  duration: string;
};

const videos: Video[] = [
  { id: "Uiz8mLmORCk", title: "Power Automate Cloud: Upload documents to SharePoint and display attachments | workflow Guide", views: "36", viewsRaw: 36, published: "7 months ago", duration: "2m 26s" },
  { id: "Rqehza7WujI", title: "How to Remove/Clear values of particular column in Excel", views: "68", viewsRaw: 68, published: "1 year ago", duration: "6m 42s" },
  { id: "w9DdmeXu3eo", title: "UiPath + ChatGPT Integration | Automate Workflows with AI", views: "325", viewsRaw: 325, published: "1 year ago", duration: "7m 6s" },
  { id: "IIXZdj-Thec", title: "UiPath Certifications | UiPath Advanced RPA Developer Exam Guide | UiPath Certified Professional", views: "234", viewsRaw: 234, published: "1 year ago", duration: "1m 2s" },
  { id: "z-XXzWHaAGk", title: "Fix ImportError: Cannot Import Name 'url' from django.conf.urls in Django 4.0", views: "188", viewsRaw: 188, published: "1 year ago", duration: "10m 13s" },
  { id: "5oNdpeCJ0lI", title: "DateTime Manipulation | UiPath DateTime Activities | Convert DateTime to different Format", views: "162", viewsRaw: 162, published: "2 years ago", duration: "" },
  { id: "QUYwFWgOLPg", title: "UiPath Data Extraction||Pattern-Based Data Extraction||Data Scraping UiPath||Web Scraping UiPath", views: "7.3K", viewsRaw: 7300, published: "2 years ago", duration: "" },
  { id: "PuSEx80bH0U", title: "Update Column based on other Column Value on UiPath||UiPath||Working with DataTable||Update Column", views: "566", viewsRaw: 566, published: "2 years ago", duration: "14m 47s" },
  { id: "M35xCOff1Zk", title: "SAP Build Automation||SAP Invoice Data Extraction||SAP Outlook Integration||SAP Build Desktop Agent", views: "3.1K", viewsRaw: 3100, published: "2 years ago", duration: "" },
  { id: "0ldyv9cyRV8", title: "SAP Invoice Extraction||SAP Intelligent Automation||SAP Build Automation||SAP Outlook Automation", views: "1.1K", viewsRaw: 1100, published: "2 years ago", duration: "" },
  { id: "E-DRKnZX9Sk", title: "Convert Dictionary Key-Value pairs to DataTable and Write Dictionary Items to Excel File UiPath Stud", views: "470", viewsRaw: 470, published: "2 years ago", duration: "7m 23s" },
  { id: "hibL4Op6YMY", title: "Robotic Process Automation wITH Anjali", views: "291", viewsRaw: 291, published: "2 years ago", duration: "23s" },
  { id: "tCxgZof_oSw", title: "How to update values in dictionary key value pair ||How to Encrypt/Decrypt dict values||UiPath", views: "447", viewsRaw: 447, published: "2 years ago", duration: "" },
  { id: "GNoBxqnFyso", title: "Complete RPA Challenge - Invoice Extraction #RPAChallenge #powerautomatedesktop - #part5", views: "925", viewsRaw: 925, published: "2 years ago", duration: "" },
  { id: "aMNbfeJAcA0", title: "How to Connect UiPath to Power Automate||Trigger Power Automate flow from UiPath Studio||UiPath", views: "963", viewsRaw: 963, published: "2 years ago", duration: "" },
  { id: "Zar8wrhT0Dk", title: "How to Execute Python Scripts in UiPath?| UiPath Python Activities| Python Scope| Load Python Script", views: "7.7K", viewsRaw: 7700, published: "2 years ago", duration: "9m 47s" },
  { id: "gkEDwxS-cVI", title: "Complete RPA Challenge - Invoice Extraction #RPAChallenge #powerautomatedesktop - #part4", views: "864", viewsRaw: 864, published: "2 years ago", duration: "" },
  { id: "CeG6ajTamcE", title: "Complete RPA Challenge - Invoice Extraction #RPAChallenge #powerautomatedesktop - #part3", views: "844", viewsRaw: 844, published: "3 years ago", duration: "8m 40s" },
  { id: "8yqwuieaZ0I", title: "Complete RPA Challenge - Invoice Extraction #RPAChallenge #powerautomatedesktop - #part2", views: "1.2K", viewsRaw: 1200, published: "3 years ago", duration: "13m 19s" },
  { id: "WIYyzdoc6tc", title: "Insert People or Group datatype on Sharepoint using Patch function through Canvas App | Power Apps", views: "123", viewsRaw: 123, published: "3 years ago", duration: "" },
  { id: "2B8naw6Bh2s", title: "Complete RPA Challenge - Invoice Extraction #RPAChallenge #powerautomatedesktop - #part1", views: "2.5K", viewsRaw: 2500, published: "3 years ago", duration: "" },
  { id: "k2HnO2VUYjs", title: "UiPath Advance Developer Assessment #assessment #uipathdeveloper #uipathcommunity #uipathtraining", views: "151", viewsRaw: 151, published: "3 years ago", duration: "" },
  { id: "AeWH9-YJaFI", title: "Send Table data #table on Emails ,Tabular data on Mail- #uipath", views: "3.6K", viewsRaw: 3600, published: "3 years ago", duration: "" },
  { id: "_zt22j08PbU", title: "Modern design -- Complete RPA challenge by using Object Repository in UiPath", views: "369", viewsRaw: 369, published: "3 years ago", duration: "8m 24s" },
  { id: "CfuRl2bwFVM", title: "#TestSuite Uipath - Access Test manager in UiPath Orchestrator", views: "770", viewsRaw: 770, published: "3 years ago", duration: "2m 44s" },
  { id: "icm57MpvGgc", title: "Convert Text File into DataTable and store them into excel #uipathstudio #uipath #uipathtutorial", views: "3.9K", viewsRaw: 3900, published: "3 years ago", duration: "" },
  { id: "vA4hu1-g5i4", title: "Extract URL by using Send HOT KEYS activity and Get Clipboard Activity", views: "105", viewsRaw: 105, published: "3 years ago", duration: "14m 36s" },
  { id: "LLBVsqtnKEk", title: "Insert Formula on Excel UiPath #AutoFillRangeActivity #UiPath #InsertExcelFormula", views: "786", viewsRaw: 786, published: "3 years ago", duration: "12m 4s" },
  { id: "qmd6lxruuf4", title: "Deserialize XML Data and Filter the XML data in #UiPath based on given conditions.", views: "705", viewsRaw: 705, published: "4 years ago", duration: "14m 53s" },
  { id: "Mpnp5iKqcq0", title: "Convert complex XML file into Datatable and store into Excel file #UiPath #uipathcommunity", views: "1.4K", viewsRaw: 1400, published: "4 years ago", duration: "" },
];

type SortMode = "latest" | "popular";

function VideoCard({ video, rank }: { video: Video; rank?: number }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-xl overflow-hidden flex flex-col border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-200"
    >
      <div className="relative w-full aspect-video bg-[#111] overflow-hidden">
        <Image
          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {rank && rank <= 3 && (
          <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-xs font-bold text-white border border-white/20">
            #{rank}
          </div>
        )}
        {video.duration && (
          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-white font-medium">
            {video.duration}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors leading-snug line-clamp-2">
          {video.title}
        </h3>
        <div className="flex items-center justify-between mt-auto pt-1 text-[11px] text-white/40">
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            {video.views} views
          </span>
          <span>{video.published}</span>
        </div>
      </div>
    </a>
  );
}

export default function Blogs() {
  const [sort, setSort] = useState<SortMode>("latest");

  const sortedVideos = useMemo(() => {
    if (sort === "latest") return videos;
    return [...videos].sort((a, b) => b.viewsRaw - a.viewsRaw);
  }, [sort]);

  return (
    <main
      className="min-h-screen selection:bg-cyan-500/30 flex flex-col"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      <Navbar />

      <div className="flex-1 w-full">
        <section className="max-w-4xl w-full mx-auto px-4 py-12 md:py-16">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Blogs & Videos</h1>
            <p className="text-base text-white/50">
              RPA tutorials, automation tips, and project walkthroughs from my YouTube channel.
            </p>
          </div>

          <div className="flex items-center gap-2 mb-8">
            <button
              onClick={() => setSort("latest")}
              className={`px-4 py-1.5 rounded-full text-sm transition-colors duration-150 border ${
                sort === "latest"
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-transparent border-white/10 text-white/55 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              Latest
            </button>
            <button
              onClick={() => setSort("popular")}
              className={`px-4 py-1.5 rounded-full text-sm transition-colors duration-150 border ${
                sort === "popular"
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-transparent border-white/10 text-white/55 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              Popular
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedVideos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                rank={sort === "popular" ? index + 1 : undefined}
              />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
