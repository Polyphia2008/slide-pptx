import type { ComponentType } from "react";
import { Agenda, Cover, Members } from "./Opening";
import { Concept, Prep } from "./Overview";
import { DirectProcess, DirectProsCons } from "./Direct";
import { Parallel } from "./Parallel";
import { PhasedProcess, PhasedProsCons, PhasedRiskExample } from "./Phased";
import { PilotBugs, PilotConcept } from "./Pilot";
import { DataIssues, DataProcess } from "./Data";
import { RiskPlan, RiskTesting } from "./Risk";
import { Closing } from "./Closing";
import { VideoIntro } from "./Video";
export type SlideDef = {
  title: string;
  group: string;
  Component: ComponentType;
};
export const SLIDES: SlideDef[] = [
  {
    title: "Chuyển đổi hệ thống cũ sang mới",
    group: "Mở đầu",
    Component: Cover,
  },
  { title: "Thành viên nhóm 7", group: "Mở đầu", Component: Members },
  { title: "Nội dung bài thuyết trình", group: "Mở đầu", Component: Agenda },
  { title: "Video mở bài", group: "Mở đầu", Component: VideoIntro },
  {
    title: "Khái niệm và lý do chuyển đổi",
    group: "Tổng quan",
    Component: Concept,
  },
  {
    title: "Mục tiêu, khó khăn, chuẩn bị",
    group: "Tổng quan",
    Component: Prep,
  },
  {
    title: "Trực tiếp: khái niệm và quy trình",
    group: "Trực tiếp",
    Component: DirectProcess,
  },
  {
    title: "Trực tiếp: ưu, nhược, rủi ro",
    group: "Trực tiếp",
    Component: DirectProsCons,
  },
  { title: "Chuyển đổi song song", group: "Song song", Component: Parallel },
  {
    title: "Từng giai đoạn: khái niệm và quy trình",
    group: "Từng giai đoạn",
    Component: PhasedProcess,
  },
  {
    title: "Từng giai đoạn: ưu, nhược điểm",
    group: "Từng giai đoạn",
    Component: PhasedProsCons,
  },
  {
    title: "Từng giai đoạn: rủi ro và ví dụ",
    group: "Từng giai đoạn",
    Component: PhasedRiskExample,
  },
  {
    title: "Thí điểm: khái niệm và đánh giá",
    group: "Thí điểm",
    Component: PilotConcept,
  },
  {
    title: "Thí điểm: sửa lỗi, ưu nhược điểm",
    group: "Thí điểm",
    Component: PilotBugs,
  },
  {
    title: "Di chuyển dữ liệu: quy trình ETL",
    group: "Dữ liệu",
    Component: DataProcess,
  },
  {
    title: "Di chuyển dữ liệu: vấn đề và kiểm tra",
    group: "Dữ liệu",
    Component: DataIssues,
  },
  { title: "Rủi ro và kiểm thử", group: "Rủi ro", Component: RiskTesting },
  { title: "Sao lưu, đào tạo, dự phòng", group: "Rủi ro", Component: RiskPlan },
  { title: "Cảm ơn các bạn", group: "Kết thúc", Component: Closing },
];
