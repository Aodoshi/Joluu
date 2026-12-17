import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Clock3, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loadMeetings } from "@/entities/meeting/model/meeting";
import { currentUser } from "@/entities/user/model/user";
import { useCreateMeeting } from "@/features/create-meeting/model/useCreateMeeting";
import { useLanguage } from "@/shared/lib/i18n";

export function DashboardPage() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const createMeeting = useCreateMeeting();
  const [meetings] = useState(loadMeetings);
  const [quickJoinId, setQuickJoinId] = useState("");
  const [quickJoinError, setQuickJoinError] = useState("");
  const displayName = localStorage.getItem("joluu-name") ?? currentUser.name;
  const now = Date.now();
  const locale = language === "ru" ? "ru-RU" : "ky-KG";
  const upcoming = useMemo(
    () =>
      meetings
        .filter((m) => Date.parse(m.startsAt) > now)
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt)),
    [meetings, now],
  );
  const recent = useMemo(
    () =>
      meetings
        .filter((m) => Date.parse(m.startsAt) <= now)
        .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt)),
    [meetings, now],
  );
  const recentMinutes = recent.reduce(
    (total, meeting) => total + meeting.duration,
    0,
  );
  const quickJoin = () => {
    const id = quickJoinId.trim().split("/").filter(Boolean).pop() ?? "";
    if (!meetings.some((meeting) => meeting.id === id)) {
      setQuickJoinError(t("invalidMeeting"));
      return;
    }
    navigate(`/meeting/${id}`);
  };

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-7 md:px-8 md:py-9">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#777a74]">
            {new Intl.DateTimeFormat(locale, {
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date())}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#192a37]">
            {t("welcome")}, {displayName.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-[#777a74]">{t("tagline")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={createMeeting}
            className="h-10 gap-2 rounded-lg bg-[#5b67d6] px-4 text-sm text-white hover:bg-[#484fae]"
          >
            <Video size={16} /> {t("instant")}
          </Button>
          <Link
            to="/schedule"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d1cec4] bg-[#fbfaf6] px-4 text-sm font-medium text-[#192a37] hover:bg-[#e9e6dc]"
          >
            <CalendarDays size={15} /> {t("schedule")}
          </Link>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#192a37]">
                {t("upcoming")}
              </h2>
              <p className="mt-1 text-xs text-[#85857d]">
                {upcoming.length} {t("calls")}
              </p>
            </div>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#484fae] hover:underline"
            >
              {t("schedule")} <ArrowUpRight size={13} />
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="flex min-h-40 flex-col items-center justify-center border border-dashed border-[#d1cec4] bg-[#fbfaf6] px-5 text-center">
              <CalendarDays size={20} className="text-[#85857d]" />
              <p className="mt-3 text-sm font-medium text-[#192a37]">
                {t("empty")}
              </p>
              <Link
                to="/schedule"
                className="mt-3 text-xs font-medium text-[#484fae] hover:underline"
              >
                {t("create")}
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#e4e0d6] border-y border-[#d9d5ca] bg-[#fbfaf6]">
              {upcoming.map((meeting) => {
                const start = new Date(meeting.startsAt);
                return (
                  <Link
                    key={meeting.id}
                    to={`/meeting/${meeting.id}`}
                    className="group grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 transition hover:bg-[#f7f4ec] sm:grid-cols-[64px_minmax(0,1fr)_120px_24px]"
                  >
                    <div className="border-r border-[#e4e0d6] pr-3 text-center">
                      <p className="text-lg font-semibold leading-5 text-[#192a37]">
                        {start.getDate()}
                      </p>
                      <p className="mt-1 text-[10px] uppercase text-[#85857d]">
                        {start.toLocaleDateString(locale, { month: "short" })}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#18202f] group-hover:text-[#484fae]">
                        {meeting.title}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#85857d]">
                        <Clock3 size={12} />{" "}
                        {start.toLocaleTimeString(locale, {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        · {meeting.duration} {t("min")}
                      </p>
                    </div>
                    <span className="hidden text-right text-xs text-[#777a74] sm:block">
                      {meeting.id}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#99958b] group-hover:text-[#5b67d6]"
                    />
                  </Link>
                );
              })}
            </div>
          )}

          <div className="mt-9">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#192a37]">
                  {t("recent")}
                </h2>
                <p className="mt-1 text-xs text-[#85857d]">
                  {recentMinutes} {t("minutes")}
                </p>
              </div>
              <span className="text-xs text-[#85857d]">
                {recent.length} {t("calls")}
              </span>
            </div>
            {recent.length === 0 ? (
              <p className="border-y border-[#d9d5ca] bg-[#fbfaf6] px-4 py-6 text-sm text-[#85857d]">
                {t("empty")}
              </p>
            ) : (
              <div className="divide-y divide-[#e4e0d6] border-y border-[#d9d5ca] bg-[#fbfaf6]">
                {recent.slice(0, 5).map((meeting) => (
                  <Link
                    key={meeting.id}
                    to={`/meeting/${meeting.id}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3.5 hover:bg-[#f7f4ec] sm:grid-cols-[minmax(0,1fr)_130px_80px]"
                  >
                    <span className="truncate text-sm font-medium text-[#192a37]">
                      {meeting.title}
                    </span>
                    <span className="hidden text-xs text-[#85857d] sm:block">
                      {new Date(meeting.startsAt).toLocaleDateString(locale, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-right text-xs text-[#85857d]">
                      {meeting.duration} {t("min")}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-5">
          <section className="border border-[#d9d5ca] bg-[#fbfaf6] p-5">
            <h2 className="text-sm font-semibold text-[#192a37]">
              {t("quickJoin")}
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#777a74]">
              {t("meetingIdLabel")}
            </p>
            <div className="mt-3 flex gap-2">
              <Input
                value={quickJoinId}
                onChange={(event) => {
                  setQuickJoinId(event.target.value);
                  setQuickJoinError("");
                }}
                onKeyDown={(event) => event.key === "Enter" && quickJoin()}
                placeholder="482-193"
                className="h-9 min-w-0 border-[#d1cec4] bg-white text-xs"
              />
              <Button
                onClick={quickJoin}
                aria-label={t("join")}
                className="h-9 rounded-md bg-[#192a37] px-3 text-xs text-white hover:bg-[#253b4a]"
              >
                {t("join")}
              </Button>
            </div>
            {quickJoinError && (
              <p className="mt-2 text-[11px] text-[#b83c50]">
                {quickJoinError}
              </p>
            )}
          </section>
          <div className="flex items-start gap-3 border-t border-[#d9d5ca] pt-4 text-xs leading-5 text-[#777a74]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#dde0f7] text-[10px] font-semibold text-[#484fae]">
              {displayName
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div>
              <p className="font-medium text-[#192a37]">{displayName}</p>
              <p>{localStorage.getItem("joluu-email") ?? currentUser.email}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
