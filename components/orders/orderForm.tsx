'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { FormError, FormInput, FormTextarea, SubmitButton } from '@/components/ui/form';
import PhoneInput from '@/components/ui/phoneInput';
import { ordersApi } from '@/lib/api/orders';
import { productsApi } from '@/lib/api/products';
import {
  type OrderGeneralStepValues,
  type OrderProductDraftValues,
  orderGeneralStepSchema,
  orderProductDraftSchema,
} from '@/lib/validation/order';
import type { CreateOrderPayload, Product } from '@/types/api';

interface WizardItem {
  productId: string;
  quantity: number;
  product: Product;
}

const defaultGeneralValues: z.input<typeof orderGeneralStepSchema> = {
  collectionAddress: '',
  scheduledDate: '',
  representativeFirstName: '',
  representativeLastName: '',
  representativeEmail: '',
  representativePhone: '',
  recipientAddress: '',
  department: '',
  municipality: '',
  landmark: '',
  additionalInstructions: '',
  isCod: false,
  codAmount: undefined,
};

const defaultProductValues: z.input<typeof orderProductDraftSchema> = {
  name: '',
  length: 0,
  width: 0,
  height: 0,
  weight: 0,
  quantity: 1,
};

const EL_SALVADOR_DEPARTMENTS = [
  'San Salvador',
  'Santa Ana',
  'San Miguel',
  'Sonsonate',
  'Morazan',
  'La Union',
  'La Libertad',
  'Cabanas',
  'Cuscatlan',
  'San Vicente',
  'Ahuachapan',
  'La Paz',
  'Usulutan',
  'Chalatenango',
] as const;

function formatProductSize(product: Product) {
  if (product.length && product.width && product.height) {
    return `${product.length} x ${product.width} x ${product.height} cm`;
  }

  return product.dimensions ?? 'Sin dimensiones';
}

export default function OrderForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [step, setStep] = useState<1 | 2>(1);
  const [generalValues, setGeneralValues] = useState<OrderGeneralStepValues | null>(null);
  const [items, setItems] = useState<WizardItem[]>([]);
  const [wizardError, setWizardError] = useState<string | null>(null);
  const [phoneCountryCode, setPhoneCountryCode] = useState('+503');
  const [phoneNumber, setPhoneNumber] = useState('');

  const generalForm = useForm<z.input<typeof orderGeneralStepSchema>, undefined, z.output<typeof orderGeneralStepSchema>>({
    resolver: zodResolver(orderGeneralStepSchema),
    defaultValues: defaultGeneralValues,
  });

  const productForm = useForm<z.input<typeof orderProductDraftSchema>, undefined, z.output<typeof orderProductDraftSchema>>({
    resolver: zodResolver(orderProductDraftSchema),
    defaultValues: defaultProductValues,
  });

  const isCod = useWatch({ control: generalForm.control, name: 'isCod' });

  useEffect(() => {
    generalForm.setValue('representativePhone', `${phoneCountryCode}${phoneNumber}`, {
      shouldDirty: phoneNumber.length > 0,
      shouldValidate: false,
    });
  }, [generalForm, phoneCountryCode, phoneNumber]);

  const orderMutation = useMutation({
    mutationFn: (payload: CreateOrderPayload) => ordersApi.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['orders'] });
      router.push('/orders');
    },
  });

  const productMutation = useMutation({
    mutationFn: (payload: Omit<OrderProductDraftValues, 'quantity'>) => productsApi.create(payload),
  });

  const canSubmitOrder = useMemo(() => items.length > 0 && !orderMutation.isPending, [items.length, orderMutation.isPending]);

  const handleGeneralSubmit = generalForm.handleSubmit((values) => {
    setWizardError(null);
    setGeneralValues(values);
    setStep(2);
  });

  const handleAddProduct = productForm.handleSubmit(async (values) => {
    setWizardError(null);

    try {
      const product = await productMutation.mutateAsync({
        name: values.name,
        length: values.length,
        width: values.width,
        height: values.height,
        weight: values.weight,
      });

      setItems((current) => [
        ...current,
        {
          productId: product.id,
          quantity: values.quantity,
          product,
        },
      ]);

      productForm.reset(defaultProductValues);
    } catch (error) {
      setWizardError(error instanceof Error ? error.message : 'No se pudo crear el producto');
    }
  });

  const handleOrderSubmit = async () => {
    if (!generalValues) {
      setStep(1);
      return;
    }

    if (items.length === 0) {
      setWizardError('Debes agregar al menos un producto');
      return;
    }

    setWizardError(null);

    const payload: CreateOrderPayload = {
      collectionAddress: generalValues.collectionAddress,
      scheduledDate: new Date(generalValues.scheduledDate).toISOString(),
      representativeFirstName: generalValues.representativeFirstName,
      representativeLastName: generalValues.representativeLastName,
      representativeEmail: generalValues.representativeEmail,
      representativePhone: generalValues.representativePhone,
      recipientAddress: generalValues.recipientAddress,
      department: generalValues.department,
      municipality: generalValues.municipality,
      landmark: generalValues.landmark,
      additionalInstructions: generalValues.additionalInstructions,
      isCod: generalValues.isCod,
      codAmount: generalValues.isCod ? generalValues.codAmount : undefined,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    };

    try {
      await orderMutation.mutateAsync(payload);
    } catch (error) {
      setWizardError(error instanceof Error ? error.message : 'No se pudo crear la orden');
    }
  };

  const handleRemoveItem = (index: number) => {
    setItems((current) => current.filter((_, currentIndex) => currentIndex !== index));
  };

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Crear un envío</p>
        <h1 className="text-3xl font-semibold text-slate-900">Crea una orden</h1>
        <p className="text-sm leading-6 text-slate-500">
          Dale una ventaja competitiva a tu negocio con entregas <span className="font-bold">el mismo día</span> (Área Metropolitana) y <span className="font-bold">el día siguiente</span> a nivel nacional.
        </p>
      </div>

      <div className="flex items-center gap-3 text-sm font-medium">
        <span className={`rounded-full px-3 py-1 ${step === 1 ? 'bg-accent text-white' : 'bg-slate-100 text-slate-500'}`}>
          1. Información general
        </span>
        <span className={`rounded-full px-3 py-1 ${step === 2 ? 'bg-accent text-white' : 'bg-slate-100 text-slate-500'}`}>
          2. Productos
        </span>
      </div>

      <FormError message={wizardError} />

      {step === 1 ? (
        <>
        <h2 className='text-xl font-semibold text-slate-900'>Completa los datos</h2>

        <form onSubmit={handleGeneralSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <FormInput
                id="collectionAddress"
                label="Dirección de recolección"
                placeholder="Ingresa la dirección de recolección"
                error={generalForm.formState.errors.collectionAddress?.message}
                {...generalForm.register('collectionAddress')}
              />
            </div>

            <FormInput
              id="scheduledDate"
              label="Fecha programada"
              type="datetime-local"
              error={generalForm.formState.errors.scheduledDate?.message}
              {...generalForm.register('scheduledDate')}
            />

            <FormInput
              id="representativeEmail"
              label="Correo electrónico"
              type="email"
              placeholder="representante@correo.com"
              error={generalForm.formState.errors.representativeEmail?.message}
              {...generalForm.register('representativeEmail')}
            />

            <FormInput
              id="representativeFirstName"
              label="Nombre"
              placeholder="Nombre del representante"
              error={generalForm.formState.errors.representativeFirstName?.message}
              {...generalForm.register('representativeFirstName')}
            />

            <FormInput
              id="representativeLastName"
              label="Apellido"
              placeholder="Apellido del representante"
              error={generalForm.formState.errors.representativeLastName?.message}
              {...generalForm.register('representativeLastName')}
            />

            <div className="space-y-1">
              <PhoneInput
                id="representativePhone"
                label="Teléfono"
                placeholder="77777777"
                countryCode={phoneCountryCode}
                value={phoneNumber}
                onCountryCodeChange={setPhoneCountryCode}
                onPhoneChange={setPhoneNumber}
              />
              <input type="hidden" {...generalForm.register('representativePhone')} />
              {generalForm.formState.errors.representativePhone?.message ? (
                <p className="text-sm text-red-600">{generalForm.formState.errors.representativePhone.message}</p>
              ) : null}
            </div>

            <div className="md:col-span-2">
              <FormInput
                id="recipientAddress"
                label="Dirección del destinatario"
                placeholder="Ingresa la dirección de entrega"
                error={generalForm.formState.errors.recipientAddress?.message}
                {...generalForm.register('recipientAddress')}
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="department" className="ui-field-label">
                Departamento
              </label>
              <select
                id="department"
                className="ui-input"
                defaultValue=""
                {...generalForm.register('department')}
              >
                <option value="" disabled>
                  Selecciona un departamento
                </option>
                {EL_SALVADOR_DEPARTMENTS.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
              {generalForm.formState.errors.department?.message ? (
                <p className="text-sm text-red-600">{generalForm.formState.errors.department.message}</p>
              ) : null}
            </div>

            <FormInput
              id="municipality"
              label="Municipio"
              placeholder="San Salvador"
              error={generalForm.formState.errors.municipality?.message}
              {...generalForm.register('municipality')}
            />

            <FormInput
              id="landmark"
              label="Punto de referencia"
              placeholder="Cerca de..."
              error={generalForm.formState.errors.landmark?.message}
              {...generalForm.register('landmark')}
            />

            <div className="md:col-span-2">
              <FormTextarea
                id="additionalInstructions"
                label="Indicaciones adicionales"
                placeholder="Escribe cualquier instrucción especial"
                rows={4}
                error={generalForm.formState.errors.additionalInstructions?.message}
                {...generalForm.register('additionalInstructions')}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Pago contra entrega (PCE)</p>
                <p className="mt-1 text-sm text-slate-500">
                  Actívalo si el cliente va a pagar cuando la orden sea entregada.
                </p>
              </div>

              <label className="inline-flex items-center gap-3 text-sm font-medium text-slate-700">
                <input type="checkbox" className="h-5 w-5" {...generalForm.register('isCod')} />
                Activado
              </label>
            </div>

            {isCod ? (
              <div className="mt-4 max-w-xs">
                <FormInput
                  id="codAmount"
                  label="Monto contra entrega"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  error={generalForm.formState.errors.codAmount?.message}
                  {...generalForm.register('codAmount', { valueAsNumber: true })}
                />
              </div>
            ) : null}
          </div>

          <div className="flex justify-end">
            <SubmitButton loading={generalForm.formState.isSubmitting} loadingLabel="Guardando...">
              Siguiente
            </SubmitButton>
          </div>
        </form>
        </>
      ) : (
        <div className="space-y-6">
          <form onSubmit={handleAddProduct} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900">Agrega tus productos</h2>
              <p className="mt-1 text-sm text-slate-500">
                Crea cada producto desde aquí y se añadirá automáticamente a la orden.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <FormInput
                  id="productName"
                  label="Nombre"
                  placeholder="Nombre del producto"
                  error={productForm.formState.errors.name?.message}
                  {...productForm.register('name')}
                />
              </div>

              <FormInput
                id="length"
                label="Largo"
                type="number"
                step="0.01"
                placeholder="cm"
                error={productForm.formState.errors.length?.message}
                {...productForm.register('length', { valueAsNumber: true })}
              />

              <FormInput
                id="width"
                label="Ancho"
                type="number"
                step="0.01"
                placeholder="cm"
                error={productForm.formState.errors.width?.message}
                {...productForm.register('width', { valueAsNumber: true })}
              />

              <FormInput
                id="height"
                label="Alto"
                type="number"
                step="0.01"
                placeholder="cm"
                error={productForm.formState.errors.height?.message}
                {...productForm.register('height', { valueAsNumber: true })}
              />

              <FormInput
                id="weight"
                label="Peso"
                type="number"
                step="0.01"
                placeholder="lb"
                error={productForm.formState.errors.weight?.message}
                {...productForm.register('weight', { valueAsNumber: true })}
              />

              <FormInput
                id="quantity"
                label="Cantidad"
                type="number"
                min={1}
                step="1"
                error={productForm.formState.errors.quantity?.message}
                {...productForm.register('quantity', { valueAsNumber: true })}
              />
            </div>

            <div className="mt-5 flex justify-end">
              <SubmitButton loading={productMutation.isPending} loadingLabel="Agregando...">
                Agregar producto
              </SubmitButton>
            </div>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Productos agregados</h2>
                <p className="text-sm text-slate-500">Revisa y ajusta la cantidad antes de crear la orden.</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {items.length} producto{items.length === 1 ? '' : 's'}
              </span>
            </div>

            {items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
                Todavía no has agregado productos.
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div
                    key={item.productId}
                    className="grid items-center gap-4 rounded-xl border border-slate-200 p-4 lg:grid-cols-[1.5fr_1fr_1fr_auto]"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{item.product.name}</p>
                      <p className="text-sm text-slate-500">{formatProductSize(item.product)}</p>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Peso</p>
                      <p className="text-sm text-slate-700">{item.product.weight} lb</p>
                    </div>

                    <FormInput
                      id={`quantity-${index}`}
                      label="Cantidad"
                      type="number"
                      min={1}
                      step="1"
                      value={item.quantity}
                      onChange={(event) => {
                        const nextQuantity = Number(event.target.value);
                        setItems((current) =>
                          current.map((currentItem, currentIndex) =>
                            currentIndex === index
                              ? { ...currentItem, quantity: Number.isNaN(nextQuantity) ? 1 : Math.max(1, nextQuantity) }
                              : currentItem
                          )
                        );
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent hover:text-accent"
            >
              Regresar
            </button>

            <SubmitButton
              loading={orderMutation.isPending}
              loadingLabel="Enviando..."
              disabled={!canSubmitOrder || items.length === 0}
              onClick={handleOrderSubmit}
            >
              Enviar
            </SubmitButton>
          </div>
        </div>
      )}
    </section>
  );
}
