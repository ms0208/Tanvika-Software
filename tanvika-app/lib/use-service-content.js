import { useEffect, useState } from "react";
import { apiRequest } from "./api";

export function useServiceContent(slug) {
  const [service, setService] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const aliases = {
      "ai-agents": ["ai-agents-chatbots"],
      wordpress: ["wordpress-woocommerce"],
    };

    async function loadService() {
      let requestError;
      for (const candidate of [slug, ...(aliases[slug] ?? [])]) {
        try {
          const response = await apiRequest(`/services/${candidate}`);
          if (response.item) return response.item;
        } catch (error) {
          requestError = error;
        }
      }
      throw requestError instanceof Error ? requestError : new Error("The service API returned no content.");
    }

    loadService()
      .then((item) => {
        if (active) {
          setService(item);
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) {
          setService(null);
          setError(requestError instanceof Error ? requestError.message : "Could not load service content.");
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return { service, error };
}
