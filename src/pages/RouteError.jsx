import { Link, isRouteErrorResponse, useRouteError } from 'react-router'

/** Last-resort error screen for unexpected runtime/loader errors. */
export default function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error) ? `${error.status} — ${error.statusText}` : 'Ocurrió un error inesperado.'

  return (
    <main className="grid min-h-svh place-items-center bg-accent px-6 text-center text-white">
      <div>
        <h1 className="mb-4 text-40 text-white">Ups…</h1>
        <p className="lead mb-8">{message}</p>
        <Link to="/" className="btn btn-lg btn-secondary">
          VOLVER AL INICIO
        </Link>
      </div>
    </main>
  )
}
