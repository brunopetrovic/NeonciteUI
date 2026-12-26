import { DeploymentStatus } from "@/registry/ui/deployment-status";
export function Preview() {
  return (
    <DeploymentStatus
      className="w-[420px] max-w-full"
      name="api-edge"
      environment="production"
      status="ready"
      commit="9f31a2c"
      duration="52s"
    />
  );
}
export const usage = `import { DeploymentStatus } from "@/components/neoncite/deployment-status";

export function Demo() {
  return (
    <DeploymentStatus
      className="w-[420px] max-w-full"
      name="api-edge"
      environment="production"
      status="ready"
      commit="9f31a2c"
      duration="52s"
    />
  );
}
`;
