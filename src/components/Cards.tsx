import { type ReactNode } from "react";

import { MENU, type Review } from "../data";
import { cx } from "../lib/hooks";
import { Avatar, Stars, Tilt3D } from "./Display";

export function ReviewCard({
  review,
  tone = "card",
}: {
  review: Review;
  tone?: "card" | "white";
}) {
  const dish = MENU.find((d) => d.slug === review.dish);
  return (
    <Tilt3D className="h-full" maxTilt={4}>
      <figure
        className={cx(
          "flex h-full flex-col gap-4 rounded-[var(--radius-md)] p-6",
          tone === "card" ? "bg-card" : "bg-white shadow-[var(--shadow-card)]",
        )}
      >
        <Stars value={review.rating} showValue={false} size={16} />
        <blockquote className="flex-1 text-[16px] leading-relaxed">
          {review.body}
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <Avatar index={review.avatar} />
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">{review.name}</p>
            <p className="truncate text-[13px] text-muted">
              {dish?.name}
              {", "}
              {new Date(review.date + "T12:00:00").toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </figcaption>
      </figure>
    </Tilt3D>
  );
}

export function StatTile({
  value,
  label,
  children,
}: {
  value: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-[var(--radius-md)] bg-card p-5">
      <span className="text-[30px] font-semibold tracking-[-0.02em]">
        {value}
      </span>
      <span className="text-[14px] text-muted">{label}</span>
      {children}
    </div>
  );
}
