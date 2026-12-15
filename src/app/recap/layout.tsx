"use server";
import React from "react";
import { Metadata, ResolvingMetadata } from "next";
import { headers } from "next/headers";

import DefaultPage from "./[year]/page";

import { dateBuilder } from "@/lib/utils";
import { celebrationDate } from "@/config/date";
import { buildAnniversaryMetadata } from "@/lib/metadata";

export async function generateMetadata(
  _props: { params: Promise<any> },
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const header = await headers();
  const pathname = header.get("x-current-path");
  const year = pathname?.split("/recap/")[1];

  if (!year || typeof year !== "string" || !Number(year) || year.length !== 4) {
    return {};
  }

  return buildAnniversaryMetadata(Number(year), { shortTitle: true });
}

async function RecapLayout({ children }: { children: React.ReactNode }) {
  const header = await headers();
  const pathname = header.get("x-current-path");
  const year = pathname?.split("/recap/")[1];

  if (!year || typeof year !== "string" || !Number(year) || year.length !== 4) {
    return <DefaultPage params={Promise.resolve({ year: String(year) })} />;
  }

  const now = new Date();
  const targetYear = Number(year) || now.getFullYear();
  const targetDate = dateBuilder(targetYear, celebrationDate);

  if (now <= targetDate) {
    return (
      <DefaultPage params={Promise.resolve({ year: String(targetYear) })} />
    );
  }

  return children;
}

export default RecapLayout;
