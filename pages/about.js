import { NextSeo } from 'next-seo'

export default function About() {
  return (
    <>
      <NextSeo title="About Us" description="Learn more about RecipeHub and our mission." />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">About RecipeHub</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              RecipeHub is dedicated to making cooking accessible and enjoyable for everyone. We believe that great food brings people together, and our mission is to provide inspiration, guidance, and community around the joy of cooking.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">What We Offer</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 text-orange-500">✓</span>
                <span><strong>Diverse Recipes:</strong> From quick weeknight dinners to impressive special occasion dishes, we have recipes for every skill level.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-orange-500">✓</span>
                <span><strong>Cooking Tips:</strong> Learn techniques and tricks from experienced chefs and home cooks.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-orange-500">✓</span>
                <span><strong>Community:</strong> Share your cooking experiences and learn from other food enthusiasts.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-orange-500">✓</span>
                <span><strong>World Cuisines:</strong> Explore recipes from different cultures and cuisines around the globe.</span>
              </li>
            </ul>
          </section>

          <section className="bg-blue-50 p-8 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Join Our Community</h2>
            <p className="text-gray-700 mb-4">
              Whether you're a seasoned chef or just learning to cook, RecipeHub has something for you. Join thousands of food lovers who share their passion for delicious and creative cooking.
            </p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Sign Up Now</button>
          </section>
        </div>
      </main>
    </>
  )
}
