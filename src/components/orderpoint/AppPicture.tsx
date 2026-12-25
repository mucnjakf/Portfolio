const Folder = "../../assets/projects/orderpoint/food";
const Pictures = import.meta.glob<string>(
  "../../assets/projects/orderpoint/food/*.webp",
  { eager: true, query: "?no-inline", import: "default" },
);

function AppPicture({ name, className }: { name: string; className: string }) {
  return (
    <img
      src={Pictures[`${Folder}/${name}.webp`]}
      alt=""
      draggable={false}
      loading="lazy"
      className={`flex-none bg-app-tile object-cover ${className}`}
    />
  );
}

export default AppPicture;
