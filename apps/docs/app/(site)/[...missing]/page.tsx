import { notFound } from "next/navigation"

/** Sends unknown URLs to the site's own 404, which the bare root layout couldn't style. */
export default function Missing() {
  notFound()
}
