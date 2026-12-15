import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * SEO: colección de guías (blog) y oficinas en Ajustes del sitio para los datos
 * estructurados locales. Sólo crea tablas nuevas; no modifica datos existentes.
 * Las tablas nuevas se cierran a la Data API de Supabase como en rls_lockdown.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_guides_status" AS ENUM('draft', 'published');
  CREATE TABLE "guides" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_guides_status" DEFAULT 'draft' NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"slug" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"title_en" varchar,
  	"excerpt" varchar NOT NULL,
  	"excerpt_en" varchar,
  	"cover_image_id" integer,
  	"content" jsonb NOT NULL,
  	"content_en" jsonb,
  	"seo_title" varchar,
  	"seo_title_en" varchar,
  	"seo_description" varchar,
  	"seo_description_en" varchar,
  	"seo_no_index" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_office_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"telephone" varchar,
  	"street_address" varchar,
  	"postal_code" varchar,
  	"locality" varchar NOT NULL,
  	"region" varchar,
  	"latitude" numeric,
  	"longitude" numeric,
  	"opening_hours" varchar,
  	"google_business_url" varchar
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_office_locations" ADD CONSTRAINT "site_settings_office_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "guides_slug_idx" ON "guides" USING btree ("slug");
  CREATE INDEX "guides_cover_image_idx" ON "guides" USING btree ("cover_image_id");
  CREATE INDEX "guides_updated_at_idx" ON "guides" USING btree ("updated_at");
  CREATE INDEX "guides_created_at_idx" ON "guides" USING btree ("created_at");
  CREATE INDEX "site_settings_office_locations_order_idx" ON "site_settings_office_locations" USING btree ("_order");
  CREATE INDEX "site_settings_office_locations_parent_id_idx" ON "site_settings_office_locations" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_guides_id_idx" ON "payload_locked_documents_rels" USING btree ("guides_id");`)

  for (const table of ['guides', 'site_settings_office_locations']) {
    await db.execute(sql.raw(`ALTER TABLE "public"."${table}" ENABLE ROW LEVEL SECURITY;`))
    await db.execute(sql.raw(`REVOKE ALL ON TABLE "public"."${table}" FROM anon, authenticated;`))
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "guides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_office_locations" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "guides" CASCADE;
  DROP TABLE "site_settings_office_locations" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_guides_fk";
  
  DROP INDEX "payload_locked_documents_rels_guides_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "guides_id";
  DROP TYPE "public"."enum_guides_status";`)
}
