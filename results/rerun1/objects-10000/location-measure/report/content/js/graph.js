/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 2940.0, "series": [{"data": [[0.0, 24.0], [0.1, 42.0], [0.2, 50.0], [0.3, 55.0], [0.4, 60.0], [0.5, 70.0], [0.6, 96.0], [0.7, 106.0], [0.8, 117.0], [0.9, 121.0], [1.0, 127.0], [1.1, 131.0], [1.2, 138.0], [1.3, 143.0], [1.4, 146.0], [1.5, 153.0], [1.6, 157.0], [1.7, 160.0], [1.8, 165.0], [1.9, 168.0], [2.0, 172.0], [2.1, 174.0], [2.2, 178.0], [2.3, 181.0], [2.4, 184.0], [2.5, 186.0], [2.6, 188.0], [2.7, 190.0], [2.8, 192.0], [2.9, 193.0], [3.0, 194.0], [3.1, 195.0], [3.2, 196.0], [3.3, 196.0], [3.4, 197.0], [3.5, 199.0], [3.6, 199.0], [3.7, 200.0], [3.8, 201.0], [3.9, 202.0], [4.0, 203.0], [4.1, 203.0], [4.2, 204.0], [4.3, 205.0], [4.4, 206.0], [4.5, 206.0], [4.6, 207.0], [4.7, 208.0], [4.8, 209.0], [4.9, 210.0], [5.0, 210.0], [5.1, 211.0], [5.2, 212.0], [5.3, 212.0], [5.4, 213.0], [5.5, 214.0], [5.6, 214.0], [5.7, 214.0], [5.8, 215.0], [5.9, 215.0], [6.0, 216.0], [6.1, 216.0], [6.2, 216.0], [6.3, 217.0], [6.4, 217.0], [6.5, 218.0], [6.6, 218.0], [6.7, 218.0], [6.8, 219.0], [6.9, 219.0], [7.0, 220.0], [7.1, 220.0], [7.2, 220.0], [7.3, 221.0], [7.4, 221.0], [7.5, 221.0], [7.6, 221.0], [7.7, 222.0], [7.8, 222.0], [7.9, 222.0], [8.0, 223.0], [8.1, 223.0], [8.2, 223.0], [8.3, 224.0], [8.4, 224.0], [8.5, 224.0], [8.6, 225.0], [8.7, 225.0], [8.8, 225.0], [8.9, 225.0], [9.0, 226.0], [9.1, 226.0], [9.2, 226.0], [9.3, 227.0], [9.4, 227.0], [9.5, 227.0], [9.6, 227.0], [9.7, 228.0], [9.8, 228.0], [9.9, 228.0], [10.0, 229.0], [10.1, 229.0], [10.2, 229.0], [10.3, 229.0], [10.4, 230.0], [10.5, 230.0], [10.6, 230.0], [10.7, 231.0], [10.8, 231.0], [10.9, 231.0], [11.0, 231.0], [11.1, 232.0], [11.2, 232.0], [11.3, 232.0], [11.4, 233.0], [11.5, 233.0], [11.6, 233.0], [11.7, 233.0], [11.8, 234.0], [11.9, 234.0], [12.0, 234.0], [12.1, 234.0], [12.2, 235.0], [12.3, 235.0], [12.4, 235.0], [12.5, 235.0], [12.6, 235.0], [12.7, 236.0], [12.8, 236.0], [12.9, 236.0], [13.0, 236.0], [13.1, 236.0], [13.2, 237.0], [13.3, 237.0], [13.4, 237.0], [13.5, 237.0], [13.6, 237.0], [13.7, 238.0], [13.8, 238.0], [13.9, 238.0], [14.0, 238.0], [14.1, 238.0], [14.2, 238.0], [14.3, 239.0], [14.4, 239.0], [14.5, 239.0], [14.6, 239.0], [14.7, 239.0], [14.8, 239.0], [14.9, 240.0], [15.0, 240.0], [15.1, 240.0], [15.2, 240.0], [15.3, 240.0], [15.4, 240.0], [15.5, 241.0], [15.6, 241.0], [15.7, 241.0], [15.8, 241.0], [15.9, 241.0], [16.0, 241.0], [16.1, 242.0], [16.2, 242.0], [16.3, 242.0], [16.4, 243.0], [16.5, 243.0], [16.6, 243.0], [16.7, 243.0], [16.8, 243.0], [16.9, 244.0], [17.0, 244.0], [17.1, 244.0], [17.2, 244.0], [17.3, 244.0], [17.4, 244.0], [17.5, 245.0], [17.6, 245.0], [17.7, 245.0], [17.8, 245.0], [17.9, 246.0], [18.0, 246.0], [18.1, 246.0], [18.2, 246.0], [18.3, 246.0], [18.4, 247.0], [18.5, 247.0], [18.6, 247.0], [18.7, 247.0], [18.8, 247.0], [18.9, 248.0], [19.0, 248.0], [19.1, 248.0], [19.2, 248.0], [19.3, 249.0], [19.4, 249.0], [19.5, 249.0], [19.6, 249.0], [19.7, 249.0], [19.8, 250.0], [19.9, 250.0], [20.0, 250.0], [20.1, 250.0], [20.2, 251.0], [20.3, 251.0], [20.4, 251.0], [20.5, 251.0], [20.6, 252.0], [20.7, 252.0], [20.8, 252.0], [20.9, 252.0], [21.0, 252.0], [21.1, 253.0], [21.2, 253.0], [21.3, 253.0], [21.4, 253.0], [21.5, 254.0], [21.6, 254.0], [21.7, 254.0], [21.8, 254.0], [21.9, 254.0], [22.0, 254.0], [22.1, 255.0], [22.2, 255.0], [22.3, 255.0], [22.4, 255.0], [22.5, 255.0], [22.6, 255.0], [22.7, 256.0], [22.8, 256.0], [22.9, 256.0], [23.0, 256.0], [23.1, 256.0], [23.2, 256.0], [23.3, 257.0], [23.4, 257.0], [23.5, 257.0], [23.6, 257.0], [23.7, 257.0], [23.8, 257.0], [23.9, 258.0], [24.0, 258.0], [24.1, 258.0], [24.2, 258.0], [24.3, 258.0], [24.4, 259.0], [24.5, 259.0], [24.6, 259.0], [24.7, 259.0], [24.8, 259.0], [24.9, 259.0], [25.0, 260.0], [25.1, 260.0], [25.2, 260.0], [25.3, 260.0], [25.4, 260.0], [25.5, 260.0], [25.6, 261.0], [25.7, 261.0], [25.8, 261.0], [25.9, 261.0], [26.0, 261.0], [26.1, 261.0], [26.2, 262.0], [26.3, 262.0], [26.4, 262.0], [26.5, 262.0], [26.6, 262.0], [26.7, 262.0], [26.8, 263.0], [26.9, 263.0], [27.0, 263.0], [27.1, 263.0], [27.2, 263.0], [27.3, 263.0], [27.4, 264.0], [27.5, 264.0], [27.6, 264.0], [27.7, 264.0], [27.8, 264.0], [27.9, 264.0], [28.0, 265.0], [28.1, 265.0], [28.2, 265.0], [28.3, 265.0], [28.4, 265.0], [28.5, 265.0], [28.6, 265.0], [28.7, 266.0], [28.8, 266.0], [28.9, 266.0], [29.0, 266.0], [29.1, 266.0], [29.2, 266.0], [29.3, 267.0], [29.4, 267.0], [29.5, 267.0], [29.6, 267.0], [29.7, 267.0], [29.8, 268.0], [29.9, 268.0], [30.0, 268.0], [30.1, 268.0], [30.2, 268.0], [30.3, 269.0], [30.4, 269.0], [30.5, 269.0], [30.6, 269.0], [30.7, 269.0], [30.8, 269.0], [30.9, 270.0], [31.0, 270.0], [31.1, 270.0], [31.2, 270.0], [31.3, 270.0], [31.4, 270.0], [31.5, 271.0], [31.6, 271.0], [31.7, 271.0], [31.8, 271.0], [31.9, 271.0], [32.0, 272.0], [32.1, 272.0], [32.2, 272.0], [32.3, 272.0], [32.4, 272.0], [32.5, 272.0], [32.6, 273.0], [32.7, 273.0], [32.8, 273.0], [32.9, 273.0], [33.0, 274.0], [33.1, 274.0], [33.2, 274.0], [33.3, 274.0], [33.4, 274.0], [33.5, 274.0], [33.6, 275.0], [33.7, 275.0], [33.8, 275.0], [33.9, 275.0], [34.0, 275.0], [34.1, 275.0], [34.2, 276.0], [34.3, 276.0], [34.4, 276.0], [34.5, 276.0], [34.6, 276.0], [34.7, 277.0], [34.8, 277.0], [34.9, 277.0], [35.0, 277.0], [35.1, 278.0], [35.2, 278.0], [35.3, 278.0], [35.4, 278.0], [35.5, 278.0], [35.6, 279.0], [35.7, 279.0], [35.8, 279.0], [35.9, 280.0], [36.0, 280.0], [36.1, 280.0], [36.2, 280.0], [36.3, 280.0], [36.4, 280.0], [36.5, 281.0], [36.6, 281.0], [36.7, 281.0], [36.8, 281.0], [36.9, 281.0], [37.0, 282.0], [37.1, 282.0], [37.2, 282.0], [37.3, 282.0], [37.4, 283.0], [37.5, 283.0], [37.6, 283.0], [37.7, 283.0], [37.8, 283.0], [37.9, 284.0], [38.0, 284.0], [38.1, 284.0], [38.2, 284.0], [38.3, 284.0], [38.4, 285.0], [38.5, 285.0], [38.6, 285.0], [38.7, 285.0], [38.8, 285.0], [38.9, 286.0], [39.0, 286.0], [39.1, 286.0], [39.2, 286.0], [39.3, 286.0], [39.4, 287.0], [39.5, 287.0], [39.6, 287.0], [39.7, 287.0], [39.8, 287.0], [39.9, 288.0], [40.0, 288.0], [40.1, 288.0], [40.2, 288.0], [40.3, 288.0], [40.4, 289.0], [40.5, 289.0], [40.6, 289.0], [40.7, 289.0], [40.8, 289.0], [40.9, 289.0], [41.0, 290.0], [41.1, 290.0], [41.2, 290.0], [41.3, 290.0], [41.4, 291.0], [41.5, 291.0], [41.6, 291.0], [41.7, 291.0], [41.8, 292.0], [41.9, 292.0], [42.0, 292.0], [42.1, 292.0], [42.2, 292.0], [42.3, 293.0], [42.4, 293.0], [42.5, 293.0], [42.6, 293.0], [42.7, 294.0], [42.8, 294.0], [42.9, 294.0], [43.0, 294.0], [43.1, 295.0], [43.2, 295.0], [43.3, 295.0], [43.4, 295.0], [43.5, 296.0], [43.6, 296.0], [43.7, 296.0], [43.8, 296.0], [43.9, 297.0], [44.0, 297.0], [44.1, 297.0], [44.2, 297.0], [44.3, 298.0], [44.4, 298.0], [44.5, 298.0], [44.6, 298.0], [44.7, 299.0], [44.8, 299.0], [44.9, 299.0], [45.0, 299.0], [45.1, 300.0], [45.2, 300.0], [45.3, 300.0], [45.4, 300.0], [45.5, 300.0], [45.6, 301.0], [45.7, 301.0], [45.8, 301.0], [45.9, 301.0], [46.0, 302.0], [46.1, 302.0], [46.2, 302.0], [46.3, 303.0], [46.4, 303.0], [46.5, 303.0], [46.6, 303.0], [46.7, 304.0], [46.8, 304.0], [46.9, 304.0], [47.0, 304.0], [47.1, 305.0], [47.2, 305.0], [47.3, 305.0], [47.4, 305.0], [47.5, 306.0], [47.6, 306.0], [47.7, 306.0], [47.8, 306.0], [47.9, 307.0], [48.0, 307.0], [48.1, 307.0], [48.2, 308.0], [48.3, 308.0], [48.4, 308.0], [48.5, 308.0], [48.6, 309.0], [48.7, 309.0], [48.8, 309.0], [48.9, 310.0], [49.0, 310.0], [49.1, 311.0], [49.2, 311.0], [49.3, 311.0], [49.4, 311.0], [49.5, 312.0], [49.6, 312.0], [49.7, 312.0], [49.8, 313.0], [49.9, 313.0], [50.0, 314.0], [50.1, 314.0], [50.2, 314.0], [50.3, 315.0], [50.4, 315.0], [50.5, 316.0], [50.6, 316.0], [50.7, 317.0], [50.8, 317.0], [50.9, 318.0], [51.0, 318.0], [51.1, 319.0], [51.2, 319.0], [51.3, 320.0], [51.4, 320.0], [51.5, 320.0], [51.6, 321.0], [51.7, 322.0], [51.8, 322.0], [51.9, 323.0], [52.0, 323.0], [52.1, 324.0], [52.2, 324.0], [52.3, 325.0], [52.4, 326.0], [52.5, 326.0], [52.6, 327.0], [52.7, 327.0], [52.8, 328.0], [52.9, 329.0], [53.0, 329.0], [53.1, 330.0], [53.2, 330.0], [53.3, 331.0], [53.4, 332.0], [53.5, 333.0], [53.6, 334.0], [53.7, 334.0], [53.8, 335.0], [53.9, 336.0], [54.0, 337.0], [54.1, 337.0], [54.2, 338.0], [54.3, 339.0], [54.4, 339.0], [54.5, 340.0], [54.6, 340.0], [54.7, 341.0], [54.8, 341.0], [54.9, 342.0], [55.0, 342.0], [55.1, 343.0], [55.2, 343.0], [55.3, 344.0], [55.4, 344.0], [55.5, 345.0], [55.6, 345.0], [55.7, 346.0], [55.8, 346.0], [55.9, 347.0], [56.0, 348.0], [56.1, 349.0], [56.2, 349.0], [56.3, 350.0], [56.4, 351.0], [56.5, 351.0], [56.6, 352.0], [56.7, 353.0], [56.8, 353.0], [56.9, 354.0], [57.0, 354.0], [57.1, 355.0], [57.2, 356.0], [57.3, 356.0], [57.4, 357.0], [57.5, 358.0], [57.6, 358.0], [57.7, 359.0], [57.8, 359.0], [57.9, 360.0], [58.0, 361.0], [58.1, 362.0], [58.2, 362.0], [58.3, 363.0], [58.4, 363.0], [58.5, 364.0], [58.6, 365.0], [58.7, 365.0], [58.8, 366.0], [58.9, 366.0], [59.0, 367.0], [59.1, 368.0], [59.2, 369.0], [59.3, 370.0], [59.4, 371.0], [59.5, 371.0], [59.6, 372.0], [59.7, 373.0], [59.8, 374.0], [59.9, 374.0], [60.0, 375.0], [60.1, 376.0], [60.2, 376.0], [60.3, 377.0], [60.4, 378.0], [60.5, 378.0], [60.6, 379.0], [60.7, 380.0], [60.8, 381.0], [60.9, 382.0], [61.0, 383.0], [61.1, 384.0], [61.2, 384.0], [61.3, 385.0], [61.4, 385.0], [61.5, 386.0], [61.6, 387.0], [61.7, 387.0], [61.8, 388.0], [61.9, 389.0], [62.0, 390.0], [62.1, 391.0], [62.2, 391.0], [62.3, 392.0], [62.4, 393.0], [62.5, 394.0], [62.6, 395.0], [62.7, 396.0], [62.8, 397.0], [62.9, 398.0], [63.0, 398.0], [63.1, 400.0], [63.2, 400.0], [63.3, 401.0], [63.4, 402.0], [63.5, 403.0], [63.6, 404.0], [63.7, 405.0], [63.8, 407.0], [63.9, 407.0], [64.0, 408.0], [64.1, 409.0], [64.2, 410.0], [64.3, 411.0], [64.4, 412.0], [64.5, 412.0], [64.6, 414.0], [64.7, 415.0], [64.8, 415.0], [64.9, 416.0], [65.0, 417.0], [65.1, 417.0], [65.2, 418.0], [65.3, 418.0], [65.4, 419.0], [65.5, 420.0], [65.6, 421.0], [65.7, 422.0], [65.8, 422.0], [65.9, 423.0], [66.0, 423.0], [66.1, 424.0], [66.2, 425.0], [66.3, 425.0], [66.4, 426.0], [66.5, 427.0], [66.6, 427.0], [66.7, 428.0], [66.8, 429.0], [66.9, 429.0], [67.0, 430.0], [67.1, 431.0], [67.2, 431.0], [67.3, 432.0], [67.4, 433.0], [67.5, 434.0], [67.6, 435.0], [67.7, 435.0], [67.8, 436.0], [67.9, 437.0], [68.0, 437.0], [68.1, 438.0], [68.2, 439.0], [68.3, 439.0], [68.4, 440.0], [68.5, 441.0], [68.6, 441.0], [68.7, 442.0], [68.8, 443.0], [68.9, 443.0], [69.0, 444.0], [69.1, 444.0], [69.2, 445.0], [69.3, 446.0], [69.4, 446.0], [69.5, 447.0], [69.6, 448.0], [69.7, 448.0], [69.8, 449.0], [69.9, 450.0], [70.0, 450.0], [70.1, 451.0], [70.2, 452.0], [70.3, 453.0], [70.4, 453.0], [70.5, 454.0], [70.6, 454.0], [70.7, 455.0], [70.8, 456.0], [70.9, 457.0], [71.0, 457.0], [71.1, 458.0], [71.2, 459.0], [71.3, 459.0], [71.4, 460.0], [71.5, 460.0], [71.6, 461.0], [71.7, 461.0], [71.8, 462.0], [71.9, 462.0], [72.0, 463.0], [72.1, 464.0], [72.2, 464.0], [72.3, 465.0], [72.4, 465.0], [72.5, 466.0], [72.6, 466.0], [72.7, 467.0], [72.8, 467.0], [72.9, 468.0], [73.0, 468.0], [73.1, 469.0], [73.2, 469.0], [73.3, 470.0], [73.4, 471.0], [73.5, 471.0], [73.6, 472.0], [73.7, 473.0], [73.8, 473.0], [73.9, 474.0], [74.0, 475.0], [74.1, 476.0], [74.2, 476.0], [74.3, 477.0], [74.4, 477.0], [74.5, 478.0], [74.6, 478.0], [74.7, 479.0], [74.8, 479.0], [74.9, 480.0], [75.0, 481.0], [75.1, 481.0], [75.2, 482.0], [75.3, 483.0], [75.4, 483.0], [75.5, 484.0], [75.6, 484.0], [75.7, 485.0], [75.8, 486.0], [75.9, 487.0], [76.0, 487.0], [76.1, 488.0], [76.2, 488.0], [76.3, 488.0], [76.4, 489.0], [76.5, 489.0], [76.6, 490.0], [76.7, 490.0], [76.8, 491.0], [76.9, 491.0], [77.0, 492.0], [77.1, 493.0], [77.2, 493.0], [77.3, 494.0], [77.4, 494.0], [77.5, 495.0], [77.6, 495.0], [77.7, 496.0], [77.8, 496.0], [77.9, 497.0], [78.0, 498.0], [78.1, 498.0], [78.2, 499.0], [78.3, 499.0], [78.4, 500.0], [78.5, 500.0], [78.6, 501.0], [78.7, 501.0], [78.8, 502.0], [78.9, 502.0], [79.0, 503.0], [79.1, 504.0], [79.2, 504.0], [79.3, 505.0], [79.4, 505.0], [79.5, 506.0], [79.6, 507.0], [79.7, 507.0], [79.8, 508.0], [79.9, 508.0], [80.0, 509.0], [80.1, 510.0], [80.2, 510.0], [80.3, 511.0], [80.4, 512.0], [80.5, 512.0], [80.6, 513.0], [80.7, 513.0], [80.8, 514.0], [80.9, 514.0], [81.0, 515.0], [81.1, 515.0], [81.2, 516.0], [81.3, 516.0], [81.4, 517.0], [81.5, 517.0], [81.6, 518.0], [81.7, 518.0], [81.8, 519.0], [81.9, 519.0], [82.0, 520.0], [82.1, 520.0], [82.2, 521.0], [82.3, 522.0], [82.4, 522.0], [82.5, 523.0], [82.6, 523.0], [82.7, 524.0], [82.8, 525.0], [82.9, 525.0], [83.0, 526.0], [83.1, 526.0], [83.2, 527.0], [83.3, 528.0], [83.4, 529.0], [83.5, 529.0], [83.6, 530.0], [83.7, 531.0], [83.8, 532.0], [83.9, 534.0], [84.0, 535.0], [84.1, 536.0], [84.2, 536.0], [84.3, 537.0], [84.4, 538.0], [84.5, 539.0], [84.6, 540.0], [84.7, 541.0], [84.8, 542.0], [84.9, 543.0], [85.0, 544.0], [85.1, 546.0], [85.2, 547.0], [85.3, 548.0], [85.4, 549.0], [85.5, 550.0], [85.6, 551.0], [85.7, 552.0], [85.8, 554.0], [85.9, 555.0], [86.0, 557.0], [86.1, 558.0], [86.2, 559.0], [86.3, 560.0], [86.4, 561.0], [86.5, 562.0], [86.6, 563.0], [86.7, 564.0], [86.8, 565.0], [86.9, 565.0], [87.0, 566.0], [87.1, 567.0], [87.2, 568.0], [87.3, 570.0], [87.4, 570.0], [87.5, 572.0], [87.6, 573.0], [87.7, 574.0], [87.8, 575.0], [87.9, 577.0], [88.0, 578.0], [88.1, 579.0], [88.2, 580.0], [88.3, 581.0], [88.4, 582.0], [88.5, 583.0], [88.6, 585.0], [88.7, 586.0], [88.8, 586.0], [88.9, 588.0], [89.0, 589.0], [89.1, 590.0], [89.2, 592.0], [89.3, 593.0], [89.4, 594.0], [89.5, 595.0], [89.6, 596.0], [89.7, 597.0], [89.8, 598.0], [89.9, 599.0], [90.0, 600.0], [90.1, 602.0], [90.2, 603.0], [90.3, 604.0], [90.4, 605.0], [90.5, 606.0], [90.6, 608.0], [90.7, 609.0], [90.8, 610.0], [90.9, 612.0], [91.0, 613.0], [91.1, 614.0], [91.2, 615.0], [91.3, 616.0], [91.4, 618.0], [91.5, 619.0], [91.6, 619.0], [91.7, 621.0], [91.8, 622.0], [91.9, 623.0], [92.0, 624.0], [92.1, 626.0], [92.2, 628.0], [92.3, 629.0], [92.4, 630.0], [92.5, 632.0], [92.6, 633.0], [92.7, 634.0], [92.8, 636.0], [92.9, 637.0], [93.0, 638.0], [93.1, 640.0], [93.2, 641.0], [93.3, 643.0], [93.4, 645.0], [93.5, 647.0], [93.6, 649.0], [93.7, 651.0], [93.8, 653.0], [93.9, 655.0], [94.0, 656.0], [94.1, 658.0], [94.2, 661.0], [94.3, 662.0], [94.4, 663.0], [94.5, 665.0], [94.6, 667.0], [94.7, 669.0], [94.8, 670.0], [94.9, 673.0], [95.0, 676.0], [95.1, 678.0], [95.2, 681.0], [95.3, 683.0], [95.4, 684.0], [95.5, 685.0], [95.6, 687.0], [95.7, 689.0], [95.8, 690.0], [95.9, 692.0], [96.0, 693.0], [96.1, 695.0], [96.2, 697.0], [96.3, 698.0], [96.4, 700.0], [96.5, 702.0], [96.6, 704.0], [96.7, 707.0], [96.8, 709.0], [96.9, 711.0], [97.0, 714.0], [97.1, 718.0], [97.2, 721.0], [97.3, 725.0], [97.4, 728.0], [97.5, 731.0], [97.6, 736.0], [97.7, 744.0], [97.8, 751.0], [97.9, 755.0], [98.0, 759.0], [98.1, 765.0], [98.2, 769.0], [98.3, 773.0], [98.4, 777.0], [98.5, 788.0], [98.6, 802.0], [98.7, 845.0], [98.8, 871.0], [98.9, 881.0], [99.0, 896.0], [99.1, 951.0], [99.2, 1066.0], [99.3, 1275.0], [99.4, 1553.0], [99.5, 1701.0], [99.6, 1958.0], [99.7, 2297.0], [99.8, 2630.0], [99.9, 2782.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 6189.0, "series": [{"data": [[0.0, 98.0], [600.0, 964.0], [700.0, 331.0], [800.0, 63.0], [900.0, 17.0], [1000.0, 15.0], [1100.0, 6.0], [1200.0, 7.0], [1300.0, 4.0], [1400.0, 9.0], [1500.0, 5.0], [100.0, 447.0], [1600.0, 10.0], [1700.0, 10.0], [1800.0, 4.0], [1900.0, 3.0], [2000.0, 6.0], [2100.0, 3.0], [2200.0, 5.0], [2300.0, 2.0], [2400.0, 4.0], [2500.0, 6.0], [2600.0, 9.0], [2700.0, 10.0], [2800.0, 10.0], [2900.0, 3.0], [200.0, 6189.0], [300.0, 2696.0], [400.0, 2281.0], [500.0, 1730.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 90.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 11745.0, "series": [{"data": [[0.0, 11745.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3112.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 90.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 41.50984883188275, "minX": 1.79685276E12, "maxY": 50.0, "series": [{"data": [[1.79685282E12, 50.0], [1.79685276E12, 41.50984883188275], [1.79685288E12, 49.7310868109797]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685288E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 48.66666666666666, "minX": 2.0, "maxY": 491.1000000000001, "series": [{"data": [[32.0, 450.81481481481484], [33.0, 247.89285714285717], [2.0, 259.0], [34.0, 234.34374999999997], [35.0, 215.35714285714283], [36.0, 377.2608695652174], [37.0, 426.55555555555554], [38.0, 491.1000000000001], [39.0, 359.2903225806452], [40.0, 254.80555555555554], [41.0, 236.00000000000003], [42.0, 232.57894736842107], [43.0, 239.27272727272728], [44.0, 393.0], [45.0, 489.96000000000004], [46.0, 435.76000000000005], [47.0, 401.75000000000006], [48.0, 350.9444444444444], [49.0, 272.1153846153846], [3.0, 359.0], [50.0, 393.52292724801634], [4.0, 243.0], [7.0, 390.0], [8.0, 161.59999999999997], [9.0, 48.66666666666666], [10.0, 131.18518518518516], [11.0, 194.74999999999997], [12.0, 178.33333333333334], [13.0, 85.41935483870967], [14.0, 171.4375], [15.0, 164.27272727272725], [16.0, 156.25], [17.0, 188.33333333333334], [18.0, 368.6], [19.0, 347.7142857142857], [20.0, 185.49999999999997], [21.0, 174.95], [22.0, 173.0], [23.0, 219.24242424242425], [24.0, 244.63636363636365], [25.0, 301.4285714285714], [26.0, 236.57142857142858], [27.0, 212.18750000000003], [28.0, 157.21052631578945], [29.0, 176.7666666666667], [30.0, 224.5], [31.0, 433.85714285714283]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.67940054860521, 384.51916772596667]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6476.233333333334, "minX": 1.79685276E12, "maxY": 38211.05, "series": [{"data": [[1.79685282E12, 38211.05], [1.79685276E12, 10070.4], [1.79685288E12, 20671.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685282E12, 24572.9], [1.79685276E12, 6476.233333333334], [1.79685288E12, 13293.633333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685288E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 321.160329821347, "minX": 1.79685276E12, "maxY": 455.9154206650304, "series": [{"data": [[1.79685282E12, 362.5930218519853], [1.79685276E12, 321.160329821347], [1.79685288E12, 455.9154206650304]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685288E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 321.12734768666985, "minX": 1.79685276E12, "maxY": 455.9091720598097, "series": [{"data": [[1.79685282E12, 362.5795001810939], [1.79685276E12, 321.12734768666985], [1.79685288E12, 455.9091720598097]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685288E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685276E12, "maxY": 5.499312872194242, "series": [{"data": [[1.79685282E12, 1.0882530484124093], [1.79685276E12, 5.499312872194242], [1.79685288E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685288E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 24.0, "minX": 1.79685276E12, "maxY": 2940.0, "series": [{"data": [[1.79685282E12, 801.0], [1.79685276E12, 1409.0], [1.79685288E12, 2940.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685282E12, 576.6000000000004], [1.79685276E12, 509.0], [1.79685288E12, 665.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685282E12, 757.0], [1.79685276E12, 746.0], [1.79685288E12, 2301.320000000007]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685282E12, 641.7999999999993], [1.79685276E12, 576.0], [1.79685288E12, 726.8999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685282E12, 165.0], [1.79685276E12, 24.0], [1.79685288E12, 193.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685282E12, 301.0], [1.79685276E12, 299.0], [1.79685288E12, 392.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685288E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 121.0, "minX": 1.0, "maxY": 2791.0, "series": [{"data": [[14.0, 1798.0], [20.0, 2638.5], [23.0, 1428.0], [27.0, 2791.0], [46.0, 638.0], [63.0, 530.0], [70.0, 686.5], [75.0, 605.0], [79.0, 670.0], [78.0, 683.5], [76.0, 574.5], [80.0, 602.0], [87.0, 432.0], [84.0, 578.5], [86.0, 543.5], [89.0, 542.0], [88.0, 338.5], [90.0, 376.0], [91.0, 600.0], [94.0, 121.0], [93.0, 535.0], [97.0, 354.0], [99.0, 646.0], [101.0, 381.0], [105.0, 237.0], [104.0, 471.0], [107.0, 373.0], [109.0, 392.0], [111.0, 493.0], [115.0, 437.0], [116.0, 171.5], [117.0, 402.0], [119.0, 510.0], [121.0, 483.0], [123.0, 431.0], [127.0, 407.0], [125.0, 354.0], [132.0, 347.0], [133.0, 312.0], [128.0, 355.0], [129.0, 273.0], [135.0, 305.0], [140.0, 298.0], [138.0, 309.5], [136.0, 304.0], [141.0, 323.0], [142.0, 284.0], [147.0, 264.0], [145.0, 267.0], [148.0, 307.0], [144.0, 297.5], [146.0, 303.0], [150.0, 311.5], [151.0, 344.0], [157.0, 276.0], [156.0, 292.0], [155.0, 327.0], [158.0, 290.5], [152.0, 271.5], [154.0, 266.0], [160.0, 292.0], [164.0, 238.0], [161.0, 291.5], [166.0, 271.5], [163.0, 277.0], [168.0, 289.0], [176.0, 240.0], [177.0, 287.0], [181.0, 222.0], [187.0, 271.0], [188.0, 220.0], [197.0, 251.0], [196.0, 242.5], [203.0, 244.0], [1.0, 287.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 203.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 121.0, "minX": 1.0, "maxY": 2791.0, "series": [{"data": [[14.0, 1798.0], [20.0, 2638.5], [23.0, 1428.0], [27.0, 2791.0], [46.0, 637.5], [63.0, 530.0], [70.0, 686.5], [75.0, 605.0], [79.0, 670.0], [78.0, 683.5], [76.0, 574.5], [80.0, 602.0], [87.0, 432.0], [84.0, 578.0], [86.0, 543.5], [89.0, 542.0], [88.0, 338.5], [90.0, 376.0], [91.0, 600.0], [94.0, 121.0], [93.0, 535.0], [97.0, 354.0], [99.0, 646.0], [101.0, 381.0], [105.0, 237.0], [104.0, 471.0], [107.0, 373.0], [109.0, 392.0], [111.0, 493.0], [115.0, 437.0], [116.0, 171.5], [117.0, 402.0], [119.0, 510.0], [121.0, 483.0], [123.0, 431.0], [127.0, 407.0], [125.0, 354.0], [132.0, 347.0], [133.0, 312.0], [128.0, 355.0], [129.0, 273.0], [135.0, 305.0], [140.0, 298.0], [138.0, 309.5], [136.0, 304.0], [141.0, 323.0], [142.0, 284.0], [147.0, 264.0], [145.0, 267.0], [148.0, 307.0], [144.0, 297.5], [146.0, 303.0], [150.0, 311.5], [151.0, 344.0], [157.0, 276.0], [156.0, 292.0], [155.0, 327.0], [158.0, 290.5], [152.0, 271.5], [154.0, 266.0], [160.0, 292.0], [164.0, 238.0], [161.0, 291.5], [166.0, 271.5], [163.0, 277.0], [168.0, 289.0], [176.0, 240.0], [177.0, 287.0], [181.0, 222.0], [187.0, 271.0], [188.0, 220.0], [197.0, 251.0], [196.0, 242.5], [203.0, 244.0], [1.0, 282.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 203.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 37.2, "minX": 1.79685276E12, "maxY": 138.06666666666666, "series": [{"data": [[1.79685282E12, 138.06666666666666], [1.79685276E12, 37.2], [1.79685288E12, 73.85]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685288E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 36.38333333333333, "minX": 1.79685276E12, "maxY": 138.05, "series": [{"data": [[1.79685282E12, 138.05], [1.79685276E12, 36.38333333333333], [1.79685288E12, 74.68333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685288E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 36.38333333333333, "minX": 1.79685276E12, "maxY": 138.05, "series": [{"data": [[1.79685282E12, 138.05], [1.79685276E12, 36.38333333333333], [1.79685288E12, 74.68333333333334]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685288E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 36.38333333333333, "minX": 1.79685276E12, "maxY": 138.05, "series": [{"data": [[1.79685282E12, 138.05], [1.79685276E12, 36.38333333333333], [1.79685288E12, 74.68333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685288E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

