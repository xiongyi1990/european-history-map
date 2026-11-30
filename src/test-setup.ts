// Tests read partition geometry synchronously, so load every year up front.
import { loadPartitionGeometry, partitionGeometryYears } from './europe/frankish-partition-map';
await Promise.all(partitionGeometryYears().map(loadPartitionGeometry));
