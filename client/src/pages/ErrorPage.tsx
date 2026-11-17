import { isRouteErrorResponse, useRouteError } from "react-router";
import PageNotFound from "./PageNotFound";

function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 404:
        return <PageNotFound />;
    }
  }
}

export default ErrorPage;
