import { Field } from "@/components/ui/Field";
import type { OrderDetails } from "@/lib/orders";
import type { Errors } from "@/lib/validation";

export const CheckoutFields = ({ errors, values = {} }: { errors: Errors; values?: Partial<OrderDetails> }) => (
  <>
    <fieldset className="grid gap-4 sm:grid-cols-2">
      <legend className="mb-3 font-serif text-3xl font-semibold text-teal">Contact</legend>
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={values.email} error={errors.email} />
      <Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" defaultValue={values.phone} error={errors.phone} />
    </fieldset>
    <fieldset className="grid gap-4 sm:grid-cols-6">
      <legend className="mb-3 font-serif text-3xl font-semibold text-teal">Delivery address</legend>
      <Field label="Full name" name="name" autoComplete="name" defaultValue={values.name} error={errors.name} className="sm:col-span-6" />
      <Field label="Address" name="address" autoComplete="street-address" defaultValue={values.address} error={errors.address} className="sm:col-span-6" />
      <Field label="City" name="city" autoComplete="address-level2" defaultValue={values.city} error={errors.city} className="sm:col-span-2" />
      <Field label="State" name="state" autoComplete="address-level1" defaultValue={values.state} error={errors.state} className="sm:col-span-2" />
      <Field label="PIN code" name="pin" inputMode="numeric" maxLength={6} autoComplete="postal-code" defaultValue={values.pin} error={errors.pin} className="sm:col-span-2" />
      <Field label="Gift note (optional)" name="gift" multiline maxLength={240} hint="We write it by hand on a card." defaultValue={values.gift} error={errors.gift} className="sm:col-span-6" />
    </fieldset>
  </>
);
