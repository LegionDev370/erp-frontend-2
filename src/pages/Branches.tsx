import {
  CircleDot,
  ExternalLink,
  MapPin,
  MapPinOff,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Input } from "../components/ui/Input";
import { Select, type SelectOption } from "../components/ui/Select";
import ModalLayout from "../components/ui/modal";

// Namuna ma'lumotlar: maydonlar backenddagi Branch modeli bilan bir xil
const BRANCHES = [
  {
    id: 1,
    name: "Chilonzor filiali",
    address: "Qatortol ko'chasi, 28",
    phone: "+998 71 200 10 01",
    latitude: "41.286400",
    longitude: "69.212300",
    isActive: true,
    createdAt: "2024-02-12",
  },
  {
    id: 2,
    name: "Yunusobod filiali",
    address: "Amir Temur shoh ko'chasi, 108",
    phone: "+998 71 200 10 02",
    latitude: "41.340700",
    longitude: "69.286800",
    isActive: true,
    createdAt: "2024-09-01",
  },
  {
    id: 3,
    name: "Sergeli filiali",
    address: "Yangi Sergeli yo'li, 14",
    phone: "+998 71 200 10 03",
    latitude: "41.226500",
    longitude: "69.219700",
    isActive: true,
    createdAt: "2025-08-18",
  },
  {
    id: 4,
    name: "Qo'yliq filiali",
    address: "Farg'ona yo'li, 5",
    phone: null,
    latitude: null,
    longitude: null,
    isActive: false,
    createdAt: "2026-12-05",
  },
];

const STATUS_OPTIONS: SelectOption[] = [
  { value: "", label: "Barcha holatlar" },
  { value: "active", label: "Faol", dotClass: "bg-emerald-500" },
  { value: "inactive", label: "Nofaol", dotClass: "bg-slate-400" },
];

// Xaritada nuqta atrofida ko'rinadigan hudud (gradusda)
const MAP_OFFSET = 0.006;

const getMapUrl = (latitude: string, longitude: string) => {
  const lat = Number(latitude);
  const lon = Number(longitude);
  const bbox = [
    lon - MAP_OFFSET,
    lat - MAP_OFFSET,
    lon + MAP_OFFSET,
    lat + MAP_OFFSET,
  ].join(",");

  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
};

const StatusBadge = ({ isActive }: { isActive: boolean }) => (
  <span
    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
      isActive
        ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
        : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20"
    }`}
  >
    {isActive ? "Faol" : "Nofaol"}
  </span>
);

const Branches = () => {
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);

  const query = search.trim().toLowerCase();
  const branches = BRANCHES.filter((branch) => {
    const matchesSearch =
      `${branch.name} ${branch.address} ${branch.phone ?? ""}`
        .toLowerCase()
        .includes(query);
    const matchesStatus =
      !statusFilter || branch.isActive === (statusFilter === "active");
    return matchesSearch && matchesStatus;
  });

  // Tanlangan filial filterga tushmay qolsa, ro'yxatdagi birinchisi ko'rsatiladi
  const selected = branches.find((b) => b.id === selectedId) ?? branches[0];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Filiallar
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Markaz filiallari va ularning manzillari
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenCreate(true)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition"
        >
          <Plus className="h-4 w-4" />
          Filial qo&apos;shish
        </button>
      </div>

      {/* Qidiruv va filter paneli */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <Input
          size="sm"
          icon={Search}
          aria-label="Filial qidirish"
          placeholder="Nomi, manzili yoki telefoni bo'yicha qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Select
          size="sm"
          icon={CircleDot}
          value={statusFilter}
          onChange={setStatusFilter}
          options={STATUS_OPTIONS}
          className="sm:w-48"
        />
      </div>

      {selected ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid lg:h-[calc(100vh-17.25rem)] lg:min-h-[480px] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
          {/* Filiallar ro'yxati */}
          <ul className="divide-y divide-slate-100 border-b border-slate-200 lg:overflow-y-auto lg:border-b-0 lg:border-r">
            {branches.map((branch) => {
              const isSelected = branch.id === selected.id;
              return (
                <li key={branch.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(branch.id)}
                    className={`flex w-full items-start gap-3 px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500 ${
                      isSelected ? "bg-indigo-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <MapPin
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isSelected ? "text-indigo-600" : "text-slate-400"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">
                        {branch.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {branch.address}
                      </span>
                    </span>
                    <StatusBadge isActive={branch.isActive} />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Tanlangan filial */}
          <section
            aria-labelledby="branch-name"
            className="flex min-w-0 flex-col"
          >
            <div className="space-y-4 border-b border-slate-200 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2
                    id="branch-name"
                    className="text-lg font-bold text-slate-900"
                  >
                    {selected.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {selected.address}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Filialni o'chirish"
                  onClick={() => setOpenDelete(true)}
                  className="shrink-0 rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <dl className="flex flex-wrap gap-x-10 gap-y-3">
                <div>
                  <dt className="text-xs text-slate-500">Telefon</dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-800">
                    {selected.phone ? (
                      <a
                        href={`tel:${selected.phone.replaceAll(" ", "")}`}
                        className="hover:text-indigo-600 transition-colors"
                      >
                        {selected.phone}
                      </a>
                    ) : (
                      "Kiritilmagan"
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">
                    Qo&apos;shilgan sana
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-800">
                    {selected.createdAt}
                  </dd>
                </div>
                {selected.latitude && selected.longitude && (
                  <div>
                    <dt className="text-xs text-slate-500">Koordinatalar</dt>
                    <dd className="mt-0.5 text-sm font-medium text-slate-800">
                      <a
                        href={`https://www.google.com/maps?q=${selected.latitude},${selected.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        title="Google Maps'da ochish"
                        className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-500 transition-colors"
                      >
                        {selected.latitude}, {selected.longitude}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {selected.latitude && selected.longitude ? (
              <iframe
                // key: filial almashganda iframe yangidan ochiladi va brauzer tarixi to'lib ketmaydi
                key={selected.id}
                title={`${selected.name} xaritada`}
                src={getMapUrl(selected.latitude, selected.longitude)}
                className="h-80 w-full bg-slate-100 lg:h-auto lg:flex-1"
              />
            ) : (
              <div className="flex h-80 flex-col items-center justify-center bg-slate-50 px-6 text-center lg:h-auto lg:flex-1">
                <MapPinOff className="h-6 w-6 text-slate-400" />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Koordinatalar kiritilmagan
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Kenglik va uzunlik qo&apos;shilsa, filial xaritada
                  ko&apos;rinadi.
                </p>
              </div>
            )}
          </section>
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Bunday filial topilmadi
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("");
            }}
            className="mt-3 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Filterni tozalash
          </button>
        </div>
      )}

      {/* Filial yaratish modali */}
      {openCreate && (
        <ModalLayout
          title="Yangi filial qo'shish"
          size="md"
          onClose={() => setOpenCreate(false)}
        >
          {/* Hozircha faqat dizayn: "Saqlash" modalni yopadi, API keyin ulanadi */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setOpenCreate(false);
            }}
            className="overflow-y-auto p-6 space-y-4"
          >
            <div>
              <label
                htmlFor="branch-form-name"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Filial nomi
              </label>
              <Input
                id="branch-form-name"
                name="name"
                maxLength={150}
                required
                placeholder="Chilonzor filiali"
              />
            </div>

            <div>
              <label
                htmlFor="branch-form-address"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Manzil
              </label>
              <Input
                id="branch-form-address"
                name="address"
                required
                placeholder="Qatortol ko'chasi, 28"
              />
            </div>

            <div>
              <label
                htmlFor="branch-form-phone"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Telefon raqami
              </label>
              <Input
                id="branch-form-phone"
                name="phone"
                type="tel"
                maxLength={20}
                placeholder="+998712001001"
              />
            </div>

            <div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="branch-form-latitude"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Kenglik (latitude)
                  </label>
                  <Input
                    id="branch-form-latitude"
                    name="latitude"
                    type="number"
                    step="any"
                    min={-90}
                    max={90}
                    placeholder="41.286400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="branch-form-longitude"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Uzunlik (longitude)
                  </label>
                  <Input
                    id="branch-form-longitude"
                    name="longitude"
                    type="number"
                    step="any"
                    min={-180}
                    max={180}
                    placeholder="69.212300"
                  />
                </div>
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                Google Maps&apos;da kerakli joyga o&apos;ng tugmani bossangiz,
                koordinatalar chiqadi.
              </p>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                name="isActive"
                defaultChecked
                className="h-4 w-4 accent-indigo-600"
              />
              Filial faol
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setOpenCreate(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Saqlash
              </button>
            </div>
          </form>
        </ModalLayout>
      )}

      {/* O'chirishni tasdiqlash modali */}
      {openDelete && selected && (
        <ModalLayout
          title="Filialni o'chirish"
          size="sm"
          onClose={() => setOpenDelete(false)}
        >
          <div className="p-6">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-800">
                {selected.name}
              </span>{" "}
              ro&apos;yxatdan o&apos;chirilsinmi?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setOpenDelete(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={() => setOpenDelete(false)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
              >
                O&apos;chirish
              </button>
            </div>
          </div>
        </ModalLayout>
      )}
    </div>
  );
};

export default Branches;
