import { useEffect } from "react";

type PageMetadataProps = {
  title: string;
  description?: string;
  noindex?: boolean;
};

export default function PageMetadata({
  title,
  description,
  noindex = false,
}: PageMetadataProps) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const previousDescription = descriptionMeta?.content;
    if (description && descriptionMeta) descriptionMeta.content = description;

    let robotsMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]'
    );
    const createdRobotsMeta = !robotsMeta;
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    const previousRobots = robotsMeta.content;
    if (noindex) robotsMeta.content = "noindex,nofollow";

    return () => {
      document.title = previousTitle;
      if (descriptionMeta && previousDescription !== undefined)
        descriptionMeta.content = previousDescription;
      if (createdRobotsMeta) robotsMeta?.remove();
      else if (robotsMeta) robotsMeta.content = previousRobots;
    };
  }, [title, description, noindex]);

  return null;
}
