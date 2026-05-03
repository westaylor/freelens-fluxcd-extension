// Internal-fork addition for the FluxCD extension (issue freelensapp/freelens#1594,
// freelensapp/freelens-fluxcd-extension#203). The Kustomization spec.kubeConfig
// field can hold either { secretRef: { name } } OR { configMapRef: { name } }.
// Upstream details views only rendered the secretRef branch and crashed when
// the configMapRef variant was used in production. Add a ConfigMap link mirror
// of LinkToSecret so the details view can render either correctly.
import { Common, Renderer } from "@freelensapp/extensions";
import { getMaybeDetailsUrl } from "../utils";

const {
  Util: { stopPropagation },
} = Common;

const {
  Component: { MaybeLink, WithTooltip },
  K8sApi: { configMapApi },
} = Renderer;

interface LinkToConfigMapProps {
  name?: string;
  namespace?: string;
}

export function LinkToConfigMap({ name, namespace }: LinkToConfigMapProps) {
  if (!name || !namespace) return null;
  return (
    <MaybeLink
      key="link"
      to={getMaybeDetailsUrl(
        configMapApi.formatUrlForNotListing({
          name,
          namespace,
        }),
      )}
      onClick={stopPropagation}
    >
      <WithTooltip>{name}</WithTooltip>
    </MaybeLink>
  );
}
