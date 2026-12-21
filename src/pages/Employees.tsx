import { Plus, Search, ShieldCheck, Trash2, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Input, Textarea } from "../components/ui/Input";
import { Pagination } from "../components/ui/Pagination";
import { Select } from "../components/ui/Select";
import Loader from "../components/ui/loader";
import ModalLayout from "../components/ui/modal";
import type { IRegisterEmployeerForm } from "../types/register.employeer.form";
import { ROLE_OPTIONS } from "../types/role.options";
import { SALARY_TYPE_OPTIONS } from "../types/salary.type";
import useEmployeerRegister from "../hooks/api/useEmployeerRegister";
import { toast } from "react-toastify";
import useGetEmployeers, {
  type IEmployeeListItem,
} from "../hooks/api/useGetEmployeers";
import { useDeleteEmployeer } from "../hooks/api/useEmployeerDelete";

const LIMIT = 10;

const Employees = () => {
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState("");
  const [currentEmployeerId, setCurrentEmployeerId] = useState<number | null>(
    null,
  );
  const [mutateAsync, isPending, isSuccess] = useEmployeerRegister();
  const { register, control, handleSubmit } = useForm<IRegisterEmployeerForm>({
    defaultValues: { role: "DEVELOPER", salaryType: "HYBRID" },
  });

  const [data, isPendingEmployeers] = useGetEmployeers({ page, limit: LIMIT });
  const employeers: IEmployeeListItem[] = data?.users ?? [];
  const [
    deleteEmployeerAsync,
    isEmployeerDeletePending,
    isEmployeerDeleteSuccess,
  ] = useDeleteEmployeer();

  const [salaryTypeFilter, setSalaryTypeFilter] = useState("");

  const onSubmit = (form: IRegisterEmployeerForm) => {
    mutateAsync(form);
  };
  useEffect(() => {
    if (isSuccess) {
      setOpenCreate(false);
      toast.success("Xodim yaratilindi");
    }
  }, [isSuccess]);

  const onDelete = async () => {
    await deleteEmployeerAsync(currentEmployeerId as number);
    setCurrentEmployeerId(null);
  };

  useEffect(() => {
    if (isEmployeerDeleteSuccess) {
      setOpenDelete(false);
      toast.success("Xodim o'chirildi");
    }
  }, [isEmployeerDeleteSuccess]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Xodimlar
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Xodimlar ro&apos;yxati va boshqaruvi
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenCreate(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition"
        >
          <Plus className="h-4 w-4" />
          Xodim qo&apos;shish
        </button>
      </div>

      {/* Qidiruv va filter paneli */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <Input
          size="sm"
          icon={Search}
          placeholder="Ism, email yoki lavozim bo'yicha qidirish..."
          className="flex-1"
        />

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:items-center">
          <Select
            size="sm"
            icon={ShieldCheck}
            value={roleFilter}
            onChange={setRoleFilter}
            options={[{ value: "", label: "Barcha rollar" }, ...ROLE_OPTIONS]}
            className="sm:w-48"
          />

          <Select
            size="sm"
            icon={Wallet}
            value={salaryTypeFilter}
            onChange={setSalaryTypeFilter}
            options={[
              { value: "", label: "Barcha maosh turlari" },
              ...SALARY_TYPE_OPTIONS,
            ]}
            className="sm:w-52"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">F.I.Sh / Email</th>
                <th className="px-5 py-3.5">Rol</th>
                <th className="px-5 py-3.5">Lavozim / Yo&apos;nalish</th>
                <th className="px-5 py-3.5">Maosh</th>
                <th className="px-5 py-3.5">Sana</th>
                <th className="px-5 py-3.5 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isPendingEmployeers ? (
                <tr>
                  <td colSpan={6} className="h-64 text-center">
                    <Loader
                      size="md"
                      label="Xodimlar yuklanmoqda..."
                      className="text-indigo-600"
                    />
                  </td>
                </tr>
              ) : (
                employeers.map((emp: IEmployeeListItem) => (
                  <tr key={emp.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {emp.fullName}
                      </p>
                      <p className="text-xs text-slate-500">{emp.email}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-md bg-indigo-50 px-2 py-1 font-mono text-xs font-semibold text-indigo-700">
                        {emp.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-800">
                        {emp.position}
                      </p>
                      <p className="text-xs text-slate-500">
                        {emp.specialization}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-800">
                        {emp.baseSalary} so&apos;m
                      </p>
                      <p className="text-xs text-slate-500">
                        {emp.salaryType} &bull; {emp.percentageRate}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                      {emp.hireDate}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDelete(true);
                          setCurrentEmployeerId(emp.id);
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          limit={LIMIT}
          total={data?.total ?? 0}
          onChange={setPage}
        />
      </div>

      {/* Xodim yaratish modali */}
      {openCreate && (
        <ModalLayout
          title="Yangi xodim qo'shish"
          onClose={() => setOpenCreate(false)}
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="overflow-y-auto p-6 space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="employee-full-name"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  F.I.Sh (fullName)
                </label>
                <Input
                  id="employee-full-name"
                  placeholder="Azizbek Cho'riyev"
                  {...register("fullName")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-email"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Email
                </label>
                <Input
                  id="employee-email"
                  type="email"
                  placeholder="bekmurod@zarba.uz"
                  {...register("email")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-phone-number"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Telefon raqami (phone_number)
                </label>
                <Input
                  id="employee-phone-number"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+998901234567"
                  {...register("phone_number")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-role"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Rol (role)
                </label>
                <Controller
                  name="role"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="employee-role"
                      value={field.value}
                      onChange={field.onChange}
                      options={ROLE_OPTIONS}
                    />
                  )}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-position"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Lavozim (position)
                </label>

                <Input
                  id="employee-position"
                  placeholder="Backend"
                  {...register("position")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-specialization"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Mutaxassislik (specialization)
                </label>
                <Input
                  id="employee-specialization"
                  placeholder="Three.js & TypeScript"
                  {...register("specialization")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-hire-date"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Ishga kirgan sana (hireDate)
                </label>
                <Input
                  id="employee-hire-date"
                  type="date"
                  {...register("hireDate")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-salary-type"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Maosh turi (salaryType)
                </label>
                <Controller
                  name="salaryType"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="employee-salary-type"
                      value={field.value}
                      onChange={field.onChange}
                      options={SALARY_TYPE_OPTIONS}
                    />
                  )}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-base-salary"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Asosiy maosh (baseSalary)
                </label>
                <Input
                  id="employee-base-salary"
                  type="number"
                  placeholder="5000000.00"
                  {...register("baseSalary")}
                />
              </div>

              <div>
                <label
                  htmlFor="employee-percentage-rate"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Foiz ulushi (percentageRate)
                </label>
                <Input
                  id="employee-percentage-rate"
                  type="number"
                  placeholder="15.00"
                  {...register("percentageRate")}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Rasm yuklash (avatar)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="block w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-500 file:mr-3 file:rounded-l-xl file:border-0 file:bg-indigo-50 file:px-3.5 file:py-2.5 file:text-xs file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100 focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="employee-bio"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Bio
              </label>
              <Textarea
                id="employee-bio"
                placeholder="4-oy tajribaga ega Fullstack dasturchi"
              />
            </div>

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
                disabled={isPending}
                className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-70"
              >
                {isPending ? <Loader label="Saqlanmoqda..." /> : "Saqlash"}
              </button>
            </div>
          </form>
        </ModalLayout>
      )}

      {/* O'chirishni tasdiqlash modali */}
      {openDelete && (
        <ModalLayout
          title="Xodimni o'chirish"
          size="sm"
          onClose={() => setOpenDelete(false)}
        >
          <div className="p-6">
            <p className="text-sm text-slate-500">
              Ushbu xodimni ro&apos;yxatdan o&apos;chirishni tasdiqlaysizmi?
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
                onClick={() => {
                  setOpenDelete(false);
                  onDelete();
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
              >
                {isEmployeerDeletePending ? (
                  <Loader label="o'chirilmoqda" />
                ) : (
                  "o`chirish"
                )}
              </button>
            </div>
          </div>
        </ModalLayout>
      )}
    </div>
  );
};

export default Employees;
