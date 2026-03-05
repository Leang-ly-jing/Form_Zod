"use client";
import {
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { insertProduct } from "@/lib/data/product";
import { ImageUpload } from "@/lib/data/image";
import { getCategories } from "@/lib/data/category";
import { CategoryRespose } from "@/lib/category";
import { ProductRequest } from "@/lib/produce";
import { toast } from "react-toastify";
type Props = {
  categories: CategoryRespose[];
};
export default function ProductForm({ categories }: Props) {

  const formSchema = z.object({
    title: z.string().min(5, "Product title at least 5 characters long"),
    price: z.coerce.number().min(1, "Price is required"),
    description: z.string().min(10, "Description at least 10 characters"),
    category: z.string().min(1, "please choose Category"),
    images: z
      .any()
      .refine((files) => files?.length > 0, "please input image.."),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      category: "",
      images: null,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {

    try {
      const imageFormData = new FormData();
      imageFormData.append("file", values.images[0]);

      const uploadProduct = await ImageUpload(imageFormData);

      const productData = {
        title: values.title,
        price: values.price,
        description: values.description,
        categoryId: Number(values.category),
        images: [uploadProduct.location],
      };



      const resData = await insertProduct(productData);
      console.log(resData)
      // toast.dismiss();
      toast.success("Upload New Product Success fully.")

      form.reset();

    } catch (error) {
      // toast.dismiss();
      toast.error("Upload New Product Fail.")
    }
  }
  function onReset() {
    form.reset();
    form.clearErrors();
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      onReset={onReset}
      className="space-y-8 pt-10" >
      <div className="grid grid-cols-12 gap-4">
        {/* TITLE */}
        <Controller
          control={form.control}
          name="title"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Product Name</FieldLabel>
              <Input placeholder="Macbook Air M4" {...field} />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {/* PRICE */}
        <Controller
          control={form.control}
          name="price"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Price</FieldLabel>
              <Input type="number" placeholder="1500 USD" {...field} />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {/* DESCRIPTION */}
        <Controller
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Description</FieldLabel>
              <Textarea {...field} />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {/* CATEGORY */}
        <Controller
          control={form.control}
          name="category"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Category</FieldLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {/* IMAGE */}
        <Controller
          control={form.control}
          name="images"
          render={({ field, fieldState }) => (
            <Field className="col-span-12 flex flex-col gap-2">
              <FieldLabel>Upload Image</FieldLabel>
              <Input
                type="file"
                onChange={(e) => field.onChange(e.target.files)}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
        {/* BUTTON */}
        <div className="col-span-12">
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </div>
      </div>
    </form>
  );
}