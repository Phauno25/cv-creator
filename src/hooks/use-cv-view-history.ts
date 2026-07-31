import { useCallback, useEffect, useState } from "react"

import type { CvView } from "@/components/top-bar"

const DEFAULT_VIEW: CvView = "edit"
const VIEW_QUERY_PARAM = "view"

function isCvView(value: string | null): value is CvView {
  return value === "edit" || value === "split" || value === "preview"
}

function getViewFromLocation() {
  const view = new URL(window.location.href).searchParams.get(VIEW_QUERY_PARAM)
  return isCvView(view) ? view : DEFAULT_VIEW
}

function updateHistory(view: CvView, mode: "push" | "replace") {
  const url = new URL(window.location.href)
  url.searchParams.set(VIEW_QUERY_PARAM, view)

  const currentState =
    typeof window.history.state === "object" && window.history.state !== null
      ? window.history.state
      : {}
  const nextState = { ...currentState, cvView: view }

  if (mode === "push") {
    window.history.pushState(nextState, "", url)
  } else {
    window.history.replaceState(nextState, "", url)
  }
}

export function useCvViewHistory() {
  const [view, setView] = useState<CvView>(getViewFromLocation)

  useEffect(() => {
    const viewParam = new URL(window.location.href).searchParams.get(
      VIEW_QUERY_PARAM,
    )

    if (!isCvView(viewParam)) updateHistory(view, "replace")

    function handlePopState() {
      setView(getViewFromLocation())
    }

    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [view])

  const navigateToView = useCallback(
    (nextView: CvView) => {
      if (view === nextView) return

      updateHistory(nextView, "push")
      setView(nextView)
    },
    [view],
  )

  return { view, navigateToView }
}
