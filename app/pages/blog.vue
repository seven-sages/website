<script setup lang="ts">
// Not indexed while it shows sample posts; see routeRules in nuxt.config.ts.
useSeoMeta({
  title: 'Blog',
  description: 'News and articles from The Seven Sages of Rome project.'
})
</script>

<template>
  <div class="bg-[#FCFCFA] py-[clamp(3rem,6vw,8rem)]">
    <div class="mx-auto max-w-(--breakpoint-2xl) px-4 md:px-8">
      <div class="mb-10 md:mb-16">
        <h1
          class="mb-4 text-center text-2xl font-bold text-primary-900 md:mb-6 lg:text-3xl"
        >
          Blog
        </h1>
      </div>

      <div
        class="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-8"
      >
        <div class="flex flex-col overflow-hidden rounded-lg border bg-white">
          <a
            href="#"
            class="group relative block h-48 overflow-hidden bg-gray-100 md:h-64"
          >
            <img
              src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
              loading="lazy"
              alt="Photo by Minh Pham"
              class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110"
            >
          </a>

          <div class="flex flex-1 flex-col p-4 sm:p-6">
            <h2 class="mb-2 text-lg font-semibold text-primary-900">
              <a
                href="#"
                class="transition duration-100 hover:text-[var(--color-link)] active:text-[var(--color-link)]"
              >Blog Entry 1</a>
            </h2>

            <p class="mb-8 text-primary-800">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque efficitur laoreet eros tincidunt laoreet. Nullam a
              pretium tellus, id tempor ex. Ut commodo lectus sit amet volutpat
              pretium.
            </p>

            <div class="mt-auto flex items-end justify-between">
              <div class="flex items-center gap-2">
                <div
                  class="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100"
                >
                  <img
                    src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
                    loading="lazy"
                    alt="Photo by Brock Wegner"
                    class="h-full w-full object-cover object-center"
                  >
                </div>

                <div>
                  <span class="block text-[var(--color-link)]">Author</span>
                  <span class="block text-sm text-primary-800">July 19, 2023</span>
                </div>
              </div>

              <span class="rounded border px-2 py-1 text-sm text-primary-800">Article</span>
            </div>
          </div>
        </div>
        <div class="flex flex-col overflow-hidden rounded-lg border bg-white">
          <a
            href="#"
            class="group relative block h-48 overflow-hidden bg-gray-100 md:h-64"
          >
            <img
              src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
              loading="lazy"
              alt="Photo by Minh Pham"
              class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110"
            >
          </a>

          <div class="flex flex-1 flex-col p-4 sm:p-6">
            <h2 class="mb-2 text-lg font-semibold text-primary-900">
              <a
                href="#"
                class="transition duration-100 hover:text-[var(--color-link)] active:text-[var(--color-link)]"
              >Blog Entry 2</a>
            </h2>

            <p class="mb-8 text-primary-800">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque efficitur laoreet eros tincidunt laoreet. Nullam a
              pretium tellus, id tempor ex. Ut commodo lectus sit amet volutpat
              pretium.
            </p>

            <div class="mt-auto flex items-end justify-between">
              <div class="flex items-center gap-2">
                <div
                  class="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100"
                >
                  <img
                    src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
                    loading="lazy"
                    alt="Photo by Brock Wegner"
                    class="h-full w-full object-cover object-center"
                  >
                </div>

                <div>
                  <span class="block text-[var(--color-link)]">Author</span>
                  <span class="block text-sm text-primary-800">July 19, 2023</span>
                </div>
              </div>

              <span class="rounded border px-2 py-1 text-sm text-primary-800">Article</span>
            </div>
          </div>
        </div>
        <div class="flex flex-col overflow-hidden rounded-lg border bg-white">
          <a
            href="#"
            class="group relative block h-48 overflow-hidden bg-gray-100 md:h-64"
          >
            <img
              src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
              loading="lazy"
              alt="Photo by Minh Pham"
              class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110"
            >
          </a>

          <div class="flex flex-1 flex-col p-4 sm:p-6">
            <h2 class="mb-2 text-lg font-semibold text-primary-900">
              <a
                href="#"
                class="transition duration-100 hover:text-[var(--color-link)] active:text-[var(--color-link)]"
              >Blog Entry 3</a>
            </h2>

            <p class="mb-8 text-primary-800">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque efficitur laoreet eros tincidunt laoreet. Nullam a
              pretium tellus, id tempor ex. Ut commodo lectus sit amet volutpat
              pretium.
            </p>

            <div class="mt-auto flex items-end justify-between">
              <div class="flex items-center gap-2">
                <div
                  class="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100"
                >
                  <img
                    src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
                    loading="lazy"
                    alt="Photo by Brock Wegner"
                    class="h-full w-full object-cover object-center"
                  >
                </div>

                <div>
                  <span class="block text-[var(--color-link)]">Author</span>
                  <span class="block text-sm text-primary-800">July 19, 2023</span>
                </div>
              </div>

              <span class="rounded border px-2 py-1 text-sm text-primary-800">Article</span>
            </div>
          </div>
        </div>
        <div class="flex flex-col overflow-hidden rounded-lg border bg-white">
          <a
            href="#"
            class="group relative block h-48 overflow-hidden bg-gray-100 md:h-64"
          >
            <img
              src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
              loading="lazy"
              alt="Photo by Minh Pham"
              class="absolute inset-0 h-full w-full object-cover object-center transition duration-200 group-hover:scale-110"
            >
          </a>

          <div class="flex flex-1 flex-col p-4 sm:p-6">
            <h2 class="mb-2 text-lg font-semibold text-primary-900">
              <a
                href="#"
                class="transition duration-100 hover:text-[var(--color-link)] active:text-[var(--color-link)]"
              >Blog Entry 4</a>
            </h2>

            <p class="mb-8 text-primary-800">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Pellentesque efficitur laoreet eros tincidunt laoreet. Nullam a
              pretium tellus, id tempor ex. Ut commodo lectus sit amet volutpat
              pretium.
            </p>

            <div class="mt-auto flex items-end justify-between">
              <div class="flex items-center gap-2">
                <div
                  class="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100"
                >
                  <img
                    src="https://sp-ao.shortpixel.ai/client/q_glossy,ret_img,w_370/https://ssd-conf.org/wp-content/uploads/2016/06/blog-thumb-placeholder.jpg"
                    loading="lazy"
                    alt="Photo by Brock Wegner"
                    class="h-full w-full object-cover object-center"
                  >
                </div>

                <div>
                  <span class="block text-[var(--color-link)]">Author</span>
                  <span class="block text-sm text-primary-800">July 19, 2023</span>
                </div>
              </div>

              <span class="rounded border px-2 py-1 text-sm text-primary-800">Article</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
