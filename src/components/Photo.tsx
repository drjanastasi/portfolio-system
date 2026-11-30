import Image, { type ImageProps } from "next/image";

type PhotoProps = {
  /** Картинка, імпортована з теки assets */
  src: ImageProps["src"];
  /** Опис фото для читачів з екрана */
  alt: string;
  /** Яку частину фото лишати в кадрі: по горизонталі й вертикалі */
  position?: string;
  /** Завантажувати наперед: лише для фото на першому екрані */
  preload?: boolean;
  /** Ширина фото на екрані, щоб браузер обрав розмір файлу */
  sizes?: string;
};

/** Фото зі світінням. Займає всю ширину контейнера. */
export function Photo({
  src,
  alt,
  position = "50% 50%",
  preload = false,
  sizes = "100vw",
}: PhotoProps) {
  return (
    <div className="relative aspect-portrait w-full overflow-hidden rounded-card shadow-photo">
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
