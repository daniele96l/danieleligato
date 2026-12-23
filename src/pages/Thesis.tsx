import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

const results = [
  { label: 'Detection precision', value: '93.1%' },
  { label: 'Classification accuracy', value: '98.7%' },
  { label: 'Mapping precision', value: '85.5%' },
  { label: 'Median placing error', value: '18.8 cm' },
];

const pipeline = [
  {
    step: '01',
    title: 'Detect',
    body: 'YOLOv3 finds traffic signs in each camera frame and returns bounding boxes. Boxes that are too small or too large are discarded.',
  },
  {
    step: '02',
    title: 'Classify',
    body: 'A lightweight custom CNN labels each crop. Predictions below a confidence threshold of 0.8 are dropped as likely false positives.',
  },
  {
    step: '03',
    title: 'Map in 3D',
    body: 'LiDAR points that fall inside each box are clustered with DBSCAN. The nearest cluster is treated as the sign, then placed in an absolute 3D frame.',
  },
];

const Thesis = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = 'Master\'s thesis | Daniele Ligato';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <Layout>
      <article className="relative z-10 pb-16">
        <div className="border-b border-border">
          <div className="container mx-auto px-6 py-6 flex items-center justify-between gap-4">
            <Button variant="ghost" size="sm" asChild className="-ml-3">
              <Link to="/#education">
                <ArrowLeft className="w-4 h-4" />
                Back to portfolio
              </Link>
            </Button>
            <a
              href="https://www.politesi.polimi.it/handle/10589/201413"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
              POLITesi record
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <header className="border-b border-border">
          <div className="container mx-auto px-6 py-16 md:py-20 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                Master&apos;s thesis · Politecnico di Milano · 2022
              </p>
              <h1 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-5">
                Road sign recognition and localization based on deep learning and sensor fusion
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                A pipeline that detects traffic signs in camera images, classifies them, and places
                each one on a 3D map using LiDAR and RTK-GPS.
              </p>
              <dl className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                <div>
                  <dt className="text-foreground font-medium">Author</dt>
                  <dd>Daniele Ligato</dd>
                </div>
                <div>
                  <dt className="text-foreground font-medium">Advisor</dt>
                  <dd>Matteo Matteucci</dd>
                </div>
                <div>
                  <dt className="text-foreground font-medium">Co-advisors</dt>
                  <dd>Matteo Bellusci, Simone Mentasti</dd>
                </div>
                <div>
                  <dt className="text-foreground font-medium">Defended</dt>
                  <dd>20 December 2022</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-16 max-w-3xl space-y-16">
          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Abstract</h2>
            <p className="text-muted-foreground leading-relaxed">
              Mapping traffic signs by hand is slow. This work builds an automatic pipeline for a
              vehicle equipped with a camera, LiDAR, and RTK-GPS. Two convolutional networks detect
              and classify signs from vision. Point-cloud data then identifies the 3D points that
              belong to each sign, so its position can be estimated in an absolute reference system.
              The method is tested on real urban data collected by a moving mapping vehicle.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">The problem</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Traffic signs regulate traffic and keep roads safe. Driver-assistance systems already
                try to read them so a car can slow down or warn the driver. Autonomous stacks also
                rely on precomputed maps of the road, including signs, and those maps are useful for
                simulation before a system is tested on a real vehicle.
              </p>
              <p>
                The hard part is producing that map automatically: find every sign, decide what it
                means, and recover where it sits in the world.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-6">Pipeline</h2>
            <div className="grid gap-4 mb-8">
              {pipeline.map((item) => (
                <div key={item.step} className="p-5 rounded-lg border border-border bg-muted/30">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                    {item.step}
                  </p>
                  <h3 className="font-heading text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <figure className="space-y-3">
              <img
                src="/thesis/pipeline.png"
                alt="Pipeline overview: camera frames go through detection and classification, while LiDAR points are fused, clustered, and mapped."
                className="w-full rounded-lg border border-border bg-white"
              />
              <figcaption className="text-sm text-muted-foreground">
                High-level view of the mapping pipeline, from camera and LiDAR inputs to a traffic-sign map.
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Sensor fusion</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                LiDAR points are first moved into the camera frame with the calibrated rotation and
                translation between the two sensors. Only points inside a distance range and inside
                the camera field of view are kept. Each remaining 3D point is then projected onto the
                image with the camera homography.
              </p>
              <p>
                That projection is what lets a 2D bounding box pick out the LiDAR points that belong
                to a sign, even though the detector itself only sees pixels.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Detection</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Detection uses a fine-tuned YOLOv3 network, chosen because it is efficient to train
                and to run. The network is applied once per frame and returns a box for every sign it
                finds. Boxes whose diagonal is outside preset size limits are removed, since they are
                often noise or false positives.
              </p>
              <p>
                The detector was trained on the German Traffic Sign Detection Benchmark: 900 images
                and 1,206 signs, split into 600 training images and 300 test images.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Classification</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                A second, smaller CNN classifies each detected crop. Using a dedicated classifier
                makes it easier to tune accuracy on a chosen sign set, and the same detector can be
                reused in another country by swapping the classifier.
              </p>
              <p>
                The network uses stacked 3×3 convolutions, max pooling, batch normalization, a
                512-unit dense layer, dropout at 0.5, and a softmax over the sign classes. If the
                highest class probability is below 0.8, the detection is discarded.
              </p>
              <p>
                Training used the Dataset of Italian Traffic Signs: 9,254 samples in 58 classes,
                with extra German Traffic Sign Recognition Benchmark samples added for overlapping
                classes. Augmentation avoided flips and other transforms that would change a sign&apos;s
                meaning.
              </p>
            </div>
            <figure className="space-y-3">
              <img
                src="/thesis/classifier-cnn.png"
                alt="Diagram of the custom classification CNN, from input through convolution, pooling, dense, and dropout layers."
                className="w-full rounded-lg border border-border bg-white"
              />
              <figcaption className="text-sm text-muted-foreground">
                Custom classification CNN used after detection.
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">3D mapping</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                For each box, the algorithm keeps the LiDAR points that project inside it. Those
                points can include background objects, such as a tree behind the sign, so they are
                split into clusters with DBSCAN. The closest cluster is assumed to be the sign. Its
                centroid, after dropping the top and bottom 25% of points, becomes the estimated
                center.
              </p>
              <p>
                Extra checks remove leftovers: the centroid cannot sit too high above the ground, and
                the cluster diameter must fall in a plausible range. The same sign is often seen in
                several consecutive frames, so detections are merged when they are close in space,
                share a class, and come from neighboring frames. The final position is the average of
                the merged detections.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Experiments</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Real data were collected in Tavagnacco, Italy, around Adegliacco and Cavalicco. The
                vehicle carried a SITECO Road-Scanner C mapping system, a LadyBug5 spherical camera,
                and a FARO LiDAR. Ground truth was labeled by hand: boxes in the images and 3D
                positions in the point cloud.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 mb-8">
              <figure className="space-y-3">
                <img
                  src="/thesis/vehicle.jpg"
                  alt="Mapping vehicle with roof-mounted camera and LiDAR."
                  className="w-full rounded-lg border border-border bg-white object-contain"
                />
                <figcaption className="text-sm text-muted-foreground">
                  Experimental mapping vehicle.
                </figcaption>
              </figure>
              <figure className="space-y-3">
                <img
                  src="/thesis/track.png"
                  alt="Outline of the urban driving track used for the experiments."
                  className="w-full rounded-lg border border-border bg-white object-contain"
                />
                <figcaption className="text-sm text-muted-foreground">
                  Shape of the surveyed track.
                </figcaption>
              </figure>
            </div>
            <figure className="space-y-3">
              <img
                src="/thesis/detection-examples.png"
                alt="Grid of traffic-sign crops showing true positives, false negatives, and false positives from the detector."
                className="w-full max-w-xl rounded-lg border border-border bg-white"
              />
              <figcaption className="text-sm text-muted-foreground">
                Detection examples: true positives on the first row, missed signs on the second, false positives on the third.
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-6">Results</h2>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {results.map((item) => (
                <div key={item.label} className="p-4 rounded-lg border border-border">
                  <p className="font-heading text-2xl font-bold">{item.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The detector recovered 90.5% of labeled signs and missed 9.5%. Of the boxes it
                produced, 6.8% were false positives. After the 0.8 confidence filter, 60.4% of those
                false positives were removed, at the cost of 8.3% of true positives. The classifier
                then labeled 98.7% of the remaining true detections correctly.
              </p>
              <p>
                On the surveyed track, after excluding signs that were missing or corrupted in the
                point cloud, the full pipeline mapped 73.0% of ground-truth signs. Mapped signs had
                85.5% precision. Average placing error was 31.7 cm, with a median of 18.8 cm.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold mb-4">Conclusion</h2>
            <p className="text-muted-foreground leading-relaxed">
              Camera and LiDAR data can be fused to detect, classify, and place traffic signs in a
              global 3D map. The urban test shows the approach is usable on real mapping runs, and
              the same pattern could be extended to other road elements.
            </p>
          </section>
        </div>
      </article>
    </Layout>
  );
};

export default Thesis;
